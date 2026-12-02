import { EmbedBuilder } from "@discordjs/builders";
import {
	type APIApplicationCommandInteraction,
	type APIEmbed,
	type APIInteractionGuildMember,
	type APIUser,
	InteractionResponseType,
	MessageFlags,
} from "discord-api-types/v10";
import type { CommandContext } from "../types";

export const ERROR_COLOR = 0x800000;

export interface MessageBody {
	content?: string;
	embeds?: APIEmbed[];
}

export const reply = (body: MessageBody, ephemeral = false) =>
	Response.json({
		type: InteractionResponseType.ChannelMessageWithSource,
		data: { ...body, flags: ephemeral ? MessageFlags.Ephemeral : undefined },
	});

export const embedReply = (embed: EmbedBuilder, ephemeral = false) =>
	reply({ embeds: [embed.toJSON()] }, ephemeral);

export const errorEmbed = (description: string) =>
	new EmbedBuilder().setDescription(description).setColor(ERROR_COLOR);

export const somethingWentWrong = () => errorEmbed("Something went wrong!");

export const guildOnly = (interaction: APIApplicationCommandInteraction) =>
	interaction.guild_id
		? null
		: new EmbedBuilder().setDescription(
				"-# This command only works in servers.",
			);

export const getInvoker = (
	interaction: APIApplicationCommandInteraction,
): APIUser => {
	const user = interaction.member?.user ?? interaction.user;
	if (!user) throw new Error("Interaction has no user");
	return user;
};

export const getInvokerMember = (
	interaction: APIApplicationCommandInteraction,
): APIInteractionGuildMember | null => interaction.member ?? null;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Discord can take a moment to register the deferral. Retry on 404.
const editOriginal = async (
	interaction: APIApplicationCommandInteraction,
	body: MessageBody,
) => {
	const url = `https://discord.com/api/v10/webhooks/${interaction.application_id}/${interaction.token}/messages/@original`;

	for (let attempt = 0; attempt < 4; attempt++) {
		const res = await fetch(url, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
		if (res.status !== 404) {
			if (!res.ok)
				console.error(
					"Editing the reply failed:",
					res.status,
					await res.text(),
				);
			return;
		}
		await sleep(250 * (attempt + 1));
	}
};

/**
 * Replies with "thinking..." now. Runs `work` in the background, then edits the reply.
 * Use for anything that can take longer than 3 seconds.
 */
export const deferred = (
	interaction: APIApplicationCommandInteraction,
	{ waitUntil }: CommandContext,
	work: () => Promise<MessageBody>,
	ephemeral = false,
) => {
	waitUntil(
		work()
			.catch((error): MessageBody => {
				console.error("Deferred command failed:", error);
				return { embeds: [somethingWentWrong().toJSON()] };
			})
			.then((body) => editOriginal(interaction, body)),
	);

	return Response.json({
		type: InteractionResponseType.DeferredChannelMessageWithSource,
		data: ephemeral ? { flags: MessageFlags.Ephemeral } : undefined,
	});
};
