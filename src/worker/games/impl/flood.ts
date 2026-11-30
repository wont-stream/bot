import { ButtonStyle } from "discord-api-types/v10";
import type { ClickResult, Ctx, GameDefinition, Rendered } from "../types";
import { author, button, colors, customId, randomInt, row } from "../util";

interface State {
	board: number[];
	turns: number;
}

const SIZE = 13;
const MAX_TURNS = 25;
const EMOJIS = ["🟥", "🟦", "🟧", "🟪", "🟩"];

const boardContent = (state: State) => {
	let out = "";
	for (let y = 0; y < SIZE; y++) {
		for (let x = 0; x < SIZE; x++)
			out += EMOJIS[state.board[y * SIZE + x] ?? 0];
		out += "\n";
	}
	return out;
};

const actionRow = (ctx: Ctx, disabled = false) =>
	row(
		...EMOJIS.map((emoji, i) =>
			button({
				id: customId(ctx, String(i)),
				style: ButtonStyle.Primary,
				emoji,
				disabled,
			}),
		),
	);

const playing = (state: State, ctx: Ctx): Rendered => ({
	embeds: [
		{
			author: author(ctx),
			title: "Flood",
			color: colors.blurple,
			fields: [{ name: "Turns", value: `${state.turns}/${MAX_TURNS}` }],
			description: boardContent(state),
		},
	],
	components: [actionRow(ctx)],
});

const finished = (state: State, ctx: Ctx, won: boolean): Rendered => ({
	embeds: [
		{
			author: author(ctx),
			title: "Flood",
			color: colors.blurple,
			description: boardContent(state),
			fields: [
				{
					name: "Game Over",
					value: won
						? `You won! You took **${state.turns}** turns.`
						: `You lost! You took **${state.turns}** turns.`,
				},
			],
		},
	],
	components: [actionRow(ctx, true)],
});

/** Fills the top-left area with `selected`. */
const update = (state: State, selected: number): "win" | "lose" | "none" => {
	const first = state.board[0] as number;
	if (selected === first) return "none";

	state.turns += 1;

	const queue = [{ x: 0, y: 0 }];
	const visited = new Set<number>();
	while (queue.length) {
		const { x, y } = queue.shift() as { x: number; y: number };
		const index = y * SIZE + x;
		if (visited.has(index)) continue;
		visited.add(index);

		if (state.board[index] !== first) continue;
		state.board[index] = selected;

		if (y > 0) queue.push({ x, y: y - 1 });
		if (y < SIZE - 1) queue.push({ x, y: y + 1 });
		if (x > 0) queue.push({ x: x - 1, y });
		if (x < SIZE - 1) queue.push({ x: x + 1, y });
	}

	const won = state.board.every((cell) => cell === selected);
	if (state.turns >= MAX_TURNS && !won) return "lose";
	if (won) return "win";
	return "none";
};

export const flood: GameDefinition<State> = {
	versus: false,
	timeoutMs: 120_000,
	notPlayerMessage: (ctx) => `Only <@${ctx.player.id}> can use these buttons.`,

	create: () => ({
		board: Array.from({ length: SIZE * SIZE }, () => randomInt(EMOJIS.length)),
		turns: 0,
	}),

	start: (state, ctx) => playing(state, ctx),

	click: (state, ctx, _userId, action): ClickResult => {
		const selected = Number(action);
		if (
			!Number.isInteger(selected) ||
			selected < 0 ||
			selected >= EMOJIS.length
		)
			return { type: "ack" };

		const result = update(state, selected);
		if (result === "win")
			return { type: "update", render: finished(state, ctx, true), end: true };
		if (result === "lose")
			return { type: "update", render: finished(state, ctx, false), end: true };
		return { type: "update", render: playing(state, ctx) };
	},

	timeout: (state, ctx) => finished(state, ctx, false),
};
