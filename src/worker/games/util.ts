import {
	type APIButtonComponentWithCustomId,
	type APIEmbed,
	ButtonStyle,
	ComponentType,
} from "discord-api-types/v10";
import type { Ctx, Player, Row } from "./types";

export const colors = {
	green: 2600544,
	red: 15158332,
	yellow: 16236389,
	blue: 2719929,
	blurple: 5793266,
};

/** Zero width space. Discord needs a label on a button without an emoji. */
export const ZWSP = "\u200b";

export const mention = (player: Player | string) =>
	`<@${typeof player === "string" ? player : player.id}>`;

export const customId = (ctx: Ctx, action: string) => `g:${ctx.id}:${action}`;

export const author = (ctx: Ctx): APIEmbed["author"] => ({
	name: ctx.player.name,
	icon_url: ctx.player.avatar,
});

/** Footer of two player games. */
export const versus = (ctx: Ctx): APIEmbed["footer"] => ({
	text: `${ctx.player.name} vs ${ctx.opponent?.name ?? "?"}`,
});

export interface ButtonOptions {
	id: string;
	style?: ButtonStyle;
	label?: string;
	emoji?: string | null;
	disabled?: boolean;
}

export const button = (
	options: ButtonOptions,
): APIButtonComponentWithCustomId => ({
	type: ComponentType.Button,
	style: (options.style ?? ButtonStyle.Secondary) as ButtonStyle.Primary,
	custom_id: options.id,
	label: options.label,
	emoji: options.emoji ? { name: options.emoji } : undefined,
	disabled: options.disabled ?? false,
});

export const row = (...buttons: APIButtonComponentWithCustomId[]): Row => ({
	type: ComponentType.ActionRow,
	components: buttons,
});

export const randomInt = (maxExclusive: number) =>
	Math.floor(Math.random() * maxExclusive);

export const shuffle = <T>(array: T[]): T[] => {
	for (let i = array.length - 1; i > 0; i--) {
		const j = randomInt(i + 1);
		[array[i], array[j]] = [array[j] as T, array[i] as T];
	}
	return array;
};
