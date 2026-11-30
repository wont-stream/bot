import { ButtonStyle } from "discord-api-types/v10";
import type { ClickResult, Ctx, GameDefinition, Rendered, Row } from "../types";
import { author, button, colors, customId, row, shuffle, ZWSP } from "../util";

interface Tile {
	/** Emoji shown on the button. null while hidden. */
	e: string | null;
	s: ButtonStyle;
	d: boolean;
}

interface State {
	emojis: string[];
	tiles: Tile[];
	selected: number | null;
	remainingPairs: number;
	tilesTurned: number;
}

const SIZE = 5;
const JOKER = "🃏";
const POOL = [
	"🍉",
	"🍇",
	"🍊",
	"🍋",
	"🥭",
	"🍎",
	"🍏",
	"🥝",
	"🥥",
	"🍓",
	"🍒",
	"🫐",
	"🍍",
	"🍅",
	"🍐",
	"🥔",
	"🌽",
	"🥕",
	"🥬",
	"🥦",
];

const hidden = (): Tile => ({ e: null, s: ButtonStyle.Secondary, d: false });

const components = (state: State, ctx: Ctx, disabled = false): Row[] =>
	Array.from({ length: SIZE }, (_, y) =>
		row(
			...Array.from({ length: SIZE }, (_, x) => {
				const tile = state.tiles[y * SIZE + x] as Tile;
				return button({
					id: customId(ctx, `${x}-${y}`),
					style: tile.s,
					label: ZWSP,
					emoji: tile.e,
					disabled: disabled || tile.d,
				});
			}),
		),
	);

const embed = (ctx: Ctx, description: string) => ({
	author: author(ctx),
	title: "Memory",
	color: colors.blurple,
	description,
});

const finished = (state: State, ctx: Ctx, won: boolean): Rendered => ({
	embeds: [
		embed(
			ctx,
			won
				? `**You won the Game! You turned a total of \`${state.tilesTurned}\` tiles.**`
				: `**You lost the Game! You turned a total of \`${state.tilesTurned}\` tiles.**`,
		),
	],
	components: components(state, ctx, true),
});

export const memory: GameDefinition<State> = {
	versus: false,
	timeoutMs: 120_000,
	notPlayerMessage: (ctx) => `Only <@${ctx.player.id}> can use this menu.`,

	create: () => {
		const chosen = shuffle([...POOL]).slice(0, 12);
		const emojis = shuffle([...chosen, ...chosen, JOKER]);
		return {
			emojis,
			tiles: emojis.map(hidden),
			selected: null,
			remainingPairs: 12,
			tilesTurned: 0,
		};
	},

	start: (state, ctx) => ({
		embeds: [
			embed(ctx, "**Click on the buttons to match emojis with their pairs.**"),
		],
		components: components(state, ctx),
	}),

	click: (state, ctx, _userId, action): ClickResult => {
		const [xs, ys] = action.split("-");
		const x = Number(xs);
		const y = Number(ys);
		if (!Number.isInteger(x) || !Number.isInteger(y)) return { type: "ack" };
		if (x < 0 || x >= SIZE || y < 0 || y >= SIZE) return { type: "ack" };

		const index = y * SIZE + x;
		const emoji = state.emojis[index] as string;
		const tile = state.tiles[index] as Tile;
		if (tile.d) return { type: "ack" };

		state.tilesTurned += 1;

		if (state.selected === null) {
			state.selected = index;
			tile.e = emoji;
			tile.s = ButtonStyle.Primary;
		} else if (state.selected === index) {
			state.selected = null;
			tile.e = null;
			tile.s = ButtonStyle.Secondary;
		} else {
			const selectedIndex = state.selected;
			const selectedEmoji = state.emojis[selectedIndex] as string;
			const selectedTile = state.tiles[selectedIndex] as Tile;
			const matched =
				emoji === selectedEmoji || selectedEmoji === JOKER || emoji === JOKER;

			if (selectedEmoji === JOKER || emoji === JOKER) {
				// The joker matches any tile. The partner of that tile is revealed too.
				const other = emoji === JOKER ? selectedIndex : index;
				const pair = state.emojis.findIndex(
					(e, i) => e === state.emojis[other] && i !== other,
				);
				const pairTile = state.tiles[pair];
				if (pairTile) {
					pairTile.e = state.emojis[pair] as string;
					pairTile.s = ButtonStyle.Success;
					pairTile.d = true;
				}
			}

			for (const [t, e] of [
				[tile, emoji],
				[selectedTile, selectedEmoji],
			] as const) {
				t.e = e;
				t.s = matched ? ButtonStyle.Success : ButtonStyle.Danger;
				t.d = matched;
			}

			state.selected = null;

			if (!matched) {
				// Show both tiles once, then hide them again.
				const shown = components(state, ctx);
				for (const i of [index, selectedIndex]) state.tiles[i] = hidden();
				return { type: "update", render: { components: shown } };
			}

			state.remainingPairs -= 1;
		}

		if (state.remainingPairs === 0)
			return { type: "update", render: finished(state, ctx, true), end: true };

		return { type: "update", render: { components: components(state, ctx) } };
	},

	timeout: (state, ctx) => finished(state, ctx, false),
};
