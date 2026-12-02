import type { Env } from "../types";
import { botFetch } from "./discord";
import type { MessageBody } from "./respond";

export type DmResult =
	| { ok: true }
	| { ok: false; status: number; error: string };

/** Opens a DM with the user and sends one message. */
export const sendDirectMessage = async (
	env: Env,
	userId: string,
	message: MessageBody,
): Promise<DmResult> => {
	const channelRes = await botFetch(env, "/users/@me/channels", {
		method: "POST",
		body: JSON.stringify({ recipient_id: userId }),
	});
	if (!channelRes.ok)
		return {
			ok: false,
			status: channelRes.status,
			error: await channelRes.text(),
		};

	const { id } = (await channelRes.json()) as { id: string };

	const res = await botFetch(env, `/channels/${id}/messages`, {
		method: "POST",
		body: JSON.stringify(message),
	});
	if (!res.ok)
		return { ok: false, status: res.status, error: await res.text() };

	return { ok: true };
};
