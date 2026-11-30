import { ButtonStyle } from "discord-api-types/v10";
import type { ClickResult, Ctx, GameDefinition, Rendered, Row } from "../types";
import {
	author,
	button,
	colors,
	customId,
	randomInt,
	row,
	ZWSP,
} from "../util";

/** `true` mine. `false` safe and hidden. number: revealed, with that many mines around. */
type Cell = boolean | number;

interface State {
	board: Cell[];
}

const SIZE = 5;
const MINES = 5;
const NUMBER_EMOJIS = ["0️⃣", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣"];

const minesAround = (state: State, x: number, y: number) => {
	let count = 0;
	for (let dy = -1; dy <= 1; dy++) {
		for (let dx = -1; dx <= 1; dx++) {
			if (dx === 0 && dy === 0) continue;
			const nx = x + dx;
			const ny = y + dy;
			if (nx < 0 || nx >= SIZE || ny < 0 || ny >= SIZE) continue;
			if (state.board[ny * SIZE + nx] === true) count++;
		}
	}
	return count;
};

const hasFoundAll = (state: State) => !state.board.includes(false);

const components = (
	state: State,
	ctx: Ctx,
	showMines = false,
	found = false,
	disabled = false,
): Row[] =>
	Array.from({ length: SIZE }, (_, y) =>
		row(
			...Array.from({ length: SIZE }, (_, x) => {
				const cell = state.board[y * SIZE + x] as Cell;
				const showMine = cell === true && showMines;
				const numberEmoji =
					typeof cell === "number" && cell > 0 ? NUMBER_EMOJIS[cell] : null;

				const emoji = showMine ? (found ? "🚩" : "💣") : numberEmoji;
				return button({
					id: customId(ctx, `${x}-${y}`),
					style: showMine
						? found
							? ButtonStyle.Success
							: ButtonStyle.Danger
						: typeof cell === "number"
							? ButtonStyle.Secondary
							: ButtonStyle.Primary,
					emoji,
					label: emoji ? undefined : ZWSP,
					disabled,
				});
			}),
		),
	);

const embed = (ctx: Ctx, description: string) => ({
	author: author(ctx),
	title: "Minesweeper",
	color: colors.blurple,
	description,
});

const finish = (state: State, ctx: Ctx, timedOut: boolean): Rendered => {
	const won = !timedOut && hasFoundAll(state);

	// Reveal everything.
	for (let y = 0; y < SIZE; y++) {
		for (let x = 0; x < SIZE; x++) {
			if (state.board[y * SIZE + x] !== true)
				state.board[y * SIZE + x] = minesAround(state, x, y);
		}
	}

	return {
		embeds: [
			embed(
				ctx,
				won
					? "You won the Game! You successfully avoided all the mines."
					: "You lost the Game! Beaware of the mines next time.",
			),
		],
		components: components(state, ctx, true, won, true),
	};
};

export const minesweeper: GameDefinition<State> = {
	versus: false,
	timeoutMs: 120_000,
	notPlayerMessage: (ctx) => `Only <@${ctx.player.id}> can use this menu.`,

	create: () => {
		const state: State = { board: new Array(SIZE * SIZE).fill(false) };

		// Plants one extra mine, then the first reveal turns one mine into a safe number.
		// That leaves MINES mines. Same as the old behavior.
		for (let planted = 0; planted <= MINES; ) {
			const index = randomInt(SIZE) * SIZE + randomInt(SIZE);
			if (state.board[index] !== true) {
				state.board[index] = true;
				planted++;
			}
		}

		const mines = state.board.flatMap((cell, i) => (cell === true ? [i] : []));
		const around = (i: number) =>
			minesAround(state, i % SIZE, Math.floor(i / SIZE));
		const safest = mines.filter((i) => around(i) === 0);
		const pool = safest.length ? safest : mines;
		const first = pool[randomInt(pool.length)] as number;
		state.board[first] = around(first);

		return state;
	},

	start: (state, ctx) => ({
		embeds: [
			embed(ctx, "Click on the buttons to reveal the blocks except mines."),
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

		if (state.board[index] === true)
			return { type: "update", render: finish(state, ctx, false), end: true };

		state.board[index] = minesAround(state, x, y);

		if (hasFoundAll(state))
			return { type: "update", render: finish(state, ctx, false), end: true };

		return { type: "update", render: { components: components(state, ctx) } };
	},

	timeout: (state, ctx) => finish(state, ctx, true),
};
