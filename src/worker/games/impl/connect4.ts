import type { ClickResult, Ctx, GameDefinition, Rendered } from "../types";
import { button, colors, customId, mention, row, versus } from "../util";

interface State {
	/** 6 rows x 7 columns. 0 empty, 1 player, 2 opponent. */
	board: number[];
	isPlayer1Turn: boolean;
}

const EMOJIS = { board: "⚫", player1: "🔴", player2: "🟡" };
const COLUMN_EMOJIS = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣"];

const cell = (state: State, x: number, y: number) =>
	state.board[y * 7 + x] ?? 0;

const emoji = (n: number) =>
	n === 1 ? EMOJIS.player1 : n === 2 ? EMOJIS.player2 : EMOJIS.board;

const boardContent = (state: State) => {
	let out = "";
	for (let y = 0; y < 6; y++) {
		for (let x = 0; x < 7; x++) out += emoji(cell(state, x, y));
		out += "\n";
	}
	return `${out}${COLUMN_EMOJIS.join("")}`;
};

const isWinAt = (state: State, x: number, y: number, number: number) => {
	const get = (px: number, py: number) =>
		px >= 0 && px < 7 && py >= 0 && py < 6 ? cell(state, px, py) : 0;

	for (const [dx, dy] of [
		[1, 0],
		[0, 1],
		[1, 1],
		[1, -1],
	] as const) {
		let count = 1;
		for (const sign of [1, -1]) {
			for (let step = 1; step < 4; step++) {
				if (get(x + dx * step * sign, y + dy * step * sign) !== number) break;
				count++;
			}
		}
		if (count >= 4) return true;
	}
	return false;
};

const components = (state: State, ctx: Ctx, disabled = false) => {
	const make = (column: number) =>
		button({
			id: customId(ctx, String(column)),
			emoji: COLUMN_EMOJIS[column],
			disabled: disabled || cell(state, column, 0) !== 0,
		});
	return [row(...[0, 1, 2, 3].map(make)), row(...[4, 5, 6].map(make))];
};

const turn = (state: State, ctx: Ctx) => {
	const player = state.isPlayer1Turn ? ctx.player : ctx.opponent;
	return `${state.isPlayer1Turn ? EMOJIS.player1 : EMOJIS.player2} | It's player **${player?.name}**'s turn.`;
};

const playing = (state: State, ctx: Ctx): Rendered => ({
	embeds: [
		{
			title: "Connect 4",
			color: colors.blurple,
			footer: versus(ctx),
			description: boardContent(state),
			fields: [{ name: "Game Status", value: turn(state, ctx) }],
		},
	],
	components: components(state, ctx),
});

const finished = (
	state: State,
	ctx: Ctx,
	outcome: "win" | "tie" | "timeout",
): Rendered => {
	const winner = state.isPlayer1Turn ? ctx.player : ctx.opponent;
	const message =
		outcome === "win"
			? `${state.isPlayer1Turn ? EMOJIS.player1 : EMOJIS.player2} | **${winner ? mention(winner) : ""}** won the Connect 4 Game.`
			: outcome === "tie"
				? "The Game tied! No one won the Game!"
				: "The Game went unfinished! No one won the Game!";

	return {
		embeds: [
			{
				title: "Connect 4",
				color: colors.blurple,
				footer: versus(ctx),
				description: boardContent(state),
				fields: [{ name: "Game Status", value: message }],
			},
		],
		components: components(state, ctx, true),
	};
};

export const connect4: GameDefinition<State> = {
	versus: true,
	timeoutMs: 60_000,
	notPlayerMessage: (ctx) =>
		`Only ${mention(ctx.player)} and ${ctx.opponent ? mention(ctx.opponent) : ""} can use this menu.`,

	create: () => ({ board: new Array(42).fill(0), isPlayer1Turn: true }),

	start: (state, ctx) => playing(state, ctx),

	click: (state, ctx, userId, action): ClickResult => {
		const current = state.isPlayer1Turn ? ctx.player : ctx.opponent;
		if (userId !== current?.id) return { type: "ack" };

		const column = Number(action);
		if (!Number.isInteger(column) || column < 0 || column > 6)
			return { type: "ack" };

		const number = state.isPlayer1Turn ? 1 : 2;
		let placedY = -1;
		for (let y = 5; y >= 0; y--) {
			if (cell(state, column, y) === 0) {
				state.board[column + y * 7] = number;
				placedY = y;
				break;
			}
		}
		if (placedY === -1) return { type: "ack" }; // column full

		if (isWinAt(state, column, placedY, number))
			return { type: "update", render: finished(state, ctx, "win"), end: true };
		if (!state.board.includes(0))
			return { type: "update", render: finished(state, ctx, "tie"), end: true };

		state.isPlayer1Turn = !state.isPlayer1Turn;
		return { type: "update", render: playing(state, ctx) };
	},

	timeout: (state, ctx) => finished(state, ctx, "timeout"),
};
