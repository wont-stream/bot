import { render2048 } from "../png";
import type { ClickResult, Ctx, GameDefinition, Rendered } from "../types";
import {
	author,
	button,
	colors,
	customId,
	randomInt,
	row,
	ZWSP,
} from "../util";

interface State {
	/** 4x4. Stored as exponents (1 = 2, 2 = 4, ...). */
	board: number[];
	score: number;
}

type Direction = "up" | "down" | "left" | "right";
interface Pos {
	x: number;
	y: number;
}

const LENGTH = 4;
const EMOJIS = { up: "🔼", down: "🔽", right: "▶️", left: "◀️" };

const move = (pos: Pos, direction: Direction): Pos => {
	if (direction === "up") return { x: pos.x, y: pos.y - 1 };
	if (direction === "down") return { x: pos.x, y: pos.y + 1 };
	if (direction === "left") return { x: pos.x - 1, y: pos.y };
	return { x: pos.x + 1, y: pos.y };
};

const opposite = (direction: Direction): Direction =>
	direction === "up"
		? "down"
		: direction === "down"
			? "up"
			: direction === "left"
				? "right"
				: "left";

const inside = (pos: Pos) =>
	pos.x >= 0 && pos.y >= 0 && pos.x < LENGTH && pos.y < LENGTH;

const at = (state: State, pos: Pos) => state.board[pos.y * LENGTH + pos.x] ?? 0;
const set = (state: State, pos: Pos, value: number) => {
	state.board[pos.y * LENGTH + pos.x] = value;
};

const placeRandomTile = (state: State) => {
	const empty = state.board.flatMap((value, index) =>
		value === 0 ? [index] : [],
	);
	if (!empty.length) return;
	const index = empty[randomInt(empty.length)] as number;
	state.board[index] = Math.random() > 0.8 ? 2 : 1;
};

/** @returns true if the tile moved or merged */
const shift = (state: State, pos: Pos, direction: Direction, merged: Pos[]) => {
	const tile = at(state, pos);
	if (tile === 0) return false;

	let target = pos;
	for (;;) {
		target = move(target, direction);
		const targetTile = inside(target) ? at(state, target) : 0;

		const blocked =
			!inside(target) ||
			(targetTile !== 0 && targetTile !== tile) ||
			merged.some((p) => p.x === target.x && p.y === target.y);

		if (blocked) {
			const back = move(target, opposite(direction));
			if (back.x === pos.x && back.y === pos.y) return false;
			set(state, pos, 0);
			set(state, back, tile);
			return true;
		}

		if (targetTile === tile) {
			set(state, target, targetTile + 1);
			state.score += Math.floor(at(state, target) ** 2);
			set(state, pos, 0);
			merged.push(target);
			return true;
		}
	}
};

const shiftBoard = (state: State, direction: Direction) => {
	const merged: Pos[] = [];
	let moved = false;
	const vertical = direction === "up" || direction === "down";
	const forward = direction === "up" || direction === "left";

	for (let a = 0; a < LENGTH; a++) {
		const order = forward
			? Array.from({ length: LENGTH - 1 }, (_, i) => i + 1)
			: Array.from({ length: LENGTH - 1 }, (_, i) => LENGTH - 2 - i);
		for (const b of order) {
			const pos = vertical ? { x: a, y: b } : { x: b, y: a };
			moved = shift(state, pos, direction, merged) || moved;
		}
	}
	return moved;
};

const isGameOver = (state: State) => {
	let full = true;
	let moves = 0;
	for (let y = 0; y < LENGTH; y++) {
		for (let x = 0; x < LENGTH; x++) {
			const tile = at(state, { x, y });
			if (tile === 0) full = false;
			for (const direction of ["down", "left", "right", "up"] as const) {
				const next = move({ x, y }, direction);
				if (inside(next) && (at(state, next) === 0 || at(state, next) === tile))
					moves++;
			}
		}
	}
	return full && moves === 0;
};

const components = (ctx: Ctx, disabled = false) => [
	row(
		button({ id: customId(ctx, "none1"), label: ZWSP, disabled: true }),
		button({ id: customId(ctx, "up"), emoji: EMOJIS.up, disabled }),
		button({ id: customId(ctx, "none2"), label: ZWSP, disabled: true }),
	),
	row(
		button({ id: customId(ctx, "left"), emoji: EMOJIS.left, disabled }),
		button({ id: customId(ctx, "down"), emoji: EMOJIS.down, disabled }),
		button({ id: customId(ctx, "right"), emoji: EMOJIS.right, disabled }),
	),
];

const render = async (
	state: State,
	ctx: Ctx,
	over: boolean,
): Promise<Rendered> => ({
	embeds: [
		{
			author: author(ctx),
			title: "2048",
			color: colors.blurple,
			image: { url: "attachment://board.png" },
			fields: [
				{
					name: over ? "Total Score" : "Current Score",
					value: state.score.toString(),
				},
			],
		},
	],
	components: components(ctx, over),
	files: [{ name: "board.png", data: await render2048(state.board) }],
});

export const game2048: GameDefinition<State> = {
	versus: false,
	timeoutMs: 60_000,
	notPlayerMessage: (ctx) => `Only <@${ctx.player.id}> can use this menu.`,

	create: () => {
		const state: State = {
			board: new Array(LENGTH * LENGTH).fill(0),
			score: 0,
		};
		placeRandomTile(state);
		placeRandomTile(state);
		return state;
	},

	start: (state, ctx) => render(state, ctx, false),

	click: async (state, ctx, _userId, action): Promise<ClickResult> => {
		if (!["up", "down", "left", "right"].includes(action))
			return { type: "ack" };

		if (shiftBoard(state, action as Direction)) placeRandomTile(state);

		const over = isGameOver(state);
		return {
			type: "update",
			render: await render(state, ctx, over),
			end: over,
		};
	},

	timeout: (state, ctx) => render(state, ctx, true),
};

// Exposed for tests.
export const internals = { shiftBoard, isGameOver };
export type { State as State2048 };
