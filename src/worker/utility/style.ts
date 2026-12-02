import type { Env } from "../types";
import { botFetch } from "./discord";

export interface DisplayNameStyles {
	font_id: number;
	effect_id: number;
	colors: number[];
}

export type StyleResult =
	| { ok: true; status: number; styles: DisplayNameStyles | null }
	| { ok: false; status: number; error: string };

const STYLE = {
	display_name_font_id: 10,
	display_name_effect_id: 3,
	display_name_colors: [16777215],
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Applies the bot's name style in one server.
 * `retries` helps right after the bot joins, when the member can be missing for a moment.
 */
export const applyStyle = async (
	env: Env,
	guildId: string,
	{ retries = 0 }: { retries?: number } = {},
): Promise<StyleResult> => {
	for (let attempt = 0; ; attempt++) {
		const res = await botFetch(env, `/guilds/${guildId}/members/@me`, {
			method: "PATCH",
			body: JSON.stringify(STYLE),
		});

		if (res.ok) {
			const member = (await res.json()) as {
				display_name_styles: DisplayNameStyles | null;
			};
			return {
				ok: true,
				status: res.status,
				styles: member.display_name_styles,
			};
		}

		const error = await res.text();
		const retryable =
			res.status === 404 || res.status === 429 || res.status >= 500;
		if (!retryable || attempt >= retries)
			return { ok: false, status: res.status, error };

		await sleep(1000 * (attempt + 1));
	}
};
