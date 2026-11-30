import { ButtonStyle } from "discord-api-types/v10";
import type { Ctx, Rendered } from "./types";
import { button, colors, customId, mention, row } from "./util";

export const REQUEST_TIMEOUT_MS = 60_000;

const buttons = (ctx: Ctx, disabled = false) =>
	row(
		button({
			id: customId(ctx, "accept"),
			style: ButtonStyle.Success,
			label: "Accept",
			disabled,
		}),
		button({
			id: customId(ctx, "reject"),
			style: ButtonStyle.Danger,
			label: "Reject",
			disabled,
		}),
	);

/** The invite. Sent first by every two player game. */
export const request = (ctx: Ctx, name: string): Rendered => ({
	content: ctx.opponent ? mention(ctx.opponent) : undefined,
	embeds: [
		{
			color: colors.blue,
			description: `${mention(ctx.player)} has invited you for a round of **${name}**.`,
		},
	],
	components: [buttons(ctx)],
	allowedMentions: { parse: ["users"] },
});

export const rejected = (ctx: Ctx, name: string): Rendered => ({
	embeds: [
		{
			color: colors.red,
			description: `The player ${ctx.opponent ? mention(ctx.opponent) : ""} denied your request for a round of **${name}**.`,
		},
	],
	components: [buttons(ctx, true)],
});

export const noResponse = (ctx: Ctx): Rendered => ({
	embeds: [
		{
			color: colors.yellow,
			description: `Dropped the game as the player ${ctx.opponent ? mention(ctx.opponent) : ""} did not respond.`,
		},
	],
	components: [buttons(ctx, true)],
});
