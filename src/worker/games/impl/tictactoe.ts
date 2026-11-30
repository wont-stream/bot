import { ButtonStyle } from "discord-api-types/v10";
import type { ClickResult, Ctx, GameDefinition, Rendered } from "../types";
import { button, colors, customId, mention, row, versus, ZWSP } from "../util";

interface State {
	/** 9 cells. 0 empty, 1 player (X), 2 opponent (O). */
	board: number[];
	isPlayer1Turn: boolean;
}

const EMOJIS = { x: "❌", o: "🔵" };

const hasWon = (board: number[], player: number) => {
	const b = (i: number) => board[i];
	if (b(0) === b(4) && b(0) === b(8) && b(0) === player) return true;
	if (b(6) === b(4) && b(6) === b(2) && b(6) === player) return true;
	for (let i = 0; i < 3; i++) {
		if (
			b(i * 3) === b(i * 3 + 1) &&
			b(i * 3) === b(i * 3 + 2) &&
			b(i * 3) === player
		)
			return true;
		if (b(i) === b(i + 3) && b(i) === b(i + 6) && b(i) === player) return true;
	}
	return false;
};

const turnMessage = (state: State, ctx: Ctx) => {
	const player = state.isPlayer1Turn ? ctx.player : ctx.opponent;
	return `${state.isPlayer1Turn ? EMOJIS.x : EMOJIS.o} | It's player **${player?.name}**'s turn.`;
};

const components = (state: State, ctx: Ctx, disabled = false) => {
	const rows = [];
	for (let x = 0; x < 3; x++) {
		const buttons = [];
		for (let y = 0; y < 3; y++) {
			const index = y * 3 + x;
			const value = state.board[index] ?? 0;
			buttons.push(
				button({
					id: customId(ctx, String(index)),
					style: ButtonStyle.Secondary,
					emoji: value === 1 ? EMOJIS.x : value === 2 ? EMOJIS.o : null,
					label: value === 0 ? ZWSP : undefined,
					disabled: disabled || value !== 0,
				}),
			);
		}
		rows.push(row(...buttons));
	}
	return rows;
};

const embed = (ctx: Ctx, description: string) => ({
	title: "Tic Tac Toe",
	color: colors.blurple,
	footer: versus(ctx),
	description,
});

const playing = (state: State, ctx: Ctx): Rendered => ({
	embeds: [embed(ctx, turnMessage(state, ctx))],
	components: components(state, ctx),
});

const finished = (
	state: State,
	ctx: Ctx,
	outcome: "win" | "tie" | "timeout",
): Rendered => {
	const p1 = hasWon(state.board, 1);
	const winner = p1 ? ctx.player : ctx.opponent;
	const message =
		outcome === "win"
			? `${p1 ? EMOJIS.x : EMOJIS.o} | **${winner ? mention(winner) : ""}** won the TicTacToe Game.`
			: outcome === "tie"
				? "The Game tied! No one won the Game!"
				: "The Game went unfinished! No one won the Game!";

	return {
		embeds: [embed(ctx, message)],
		components: components(state, ctx, true),
	};
};

export const ticTacToe: GameDefinition<State> = {
	versus: true,
	timeoutMs: 60_000,
	notPlayerMessage: (ctx) =>
		`Only ${mention(ctx.player)} and ${ctx.opponent ? mention(ctx.opponent) : ""} can use this menu.`,

	create: () => ({ board: new Array(9).fill(0), isPlayer1Turn: true }),

	start: (state, ctx) => playing(state, ctx),

	click: (state, ctx, userId, action): ClickResult => {
		const current = state.isPlayer1Turn ? ctx.player : ctx.opponent;
		if (userId !== current?.id) return { type: "ack" };

		const index = Number(action);
		if (!Number.isInteger(index) || index < 0 || index > 8)
			return { type: "ack" };
		if (state.board[index] !== 0) return { type: "ack" };

		state.board[index] = state.isPlayer1Turn ? 1 : 2;

		if (hasWon(state.board, 1) || hasWon(state.board, 2))
			return { type: "update", render: finished(state, ctx, "win"), end: true };
		if (!state.board.includes(0))
			return { type: "update", render: finished(state, ctx, "tie"), end: true };

		state.isPlayer1Turn = !state.isPlayer1Turn;
		return { type: "update", render: playing(state, ctx) };
	},

	timeout: (state, ctx) => finished(state, ctx, "timeout"),
};
