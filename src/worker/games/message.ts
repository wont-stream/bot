import { InteractionResponseType, MessageFlags } from "discord-api-types/v10";
import type { Rendered } from "./types";

/** JSON body of a message. Files are listed in `attachments`. */
export const toPayload = (render: Rendered) => ({
	content: render.content,
	embeds: render.embeds,
	components: render.components,
	allowed_mentions: render.allowedMentions,
	attachments: render.files?.map((file, id) => ({ id, filename: file.name })),
});

/** Sends JSON, or multipart/form-data when there are files. */
export const toBody = (
	json: object,
	files: Rendered["files"],
): { body: string | FormData; headers: Record<string, string> } => {
	if (!files?.length)
		return {
			body: JSON.stringify(json),
			headers: { "Content-Type": "application/json" },
		};

	const form = new FormData();
	form.append("payload_json", JSON.stringify(json));
	files.forEach((file, i) => {
		form.append(
			`files[${i}]`,
			new Blob([file.data as BlobPart], { type: "image/png" }),
			file.name,
		);
	});
	// fetch and Response set the multipart boundary header.
	return { body: form, headers: {} };
};

export const callback = (
	type: InteractionResponseType,
	render?: Rendered,
	ephemeral = false,
): Response => {
	const data = render
		? {
				...toPayload(render),
				flags: ephemeral ? MessageFlags.Ephemeral : undefined,
			}
		: undefined;
	const json = data ? { type, data } : { type };

	if (!render?.files?.length) return Response.json(json);

	const { body } = toBody(json, render.files);
	return new Response(body);
};

export const privateMessage = (content: string) =>
	callback(InteractionResponseType.ChannelMessageWithSource, { content }, true);

export const ack = () =>
	callback(InteractionResponseType.DeferredMessageUpdate);

export const update = (render: Rendered) =>
	callback(InteractionResponseType.UpdateMessage, render);
