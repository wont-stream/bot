import { ButtonStyle } from "discord-api-types/v10";
import type { ClickResult, Ctx, GameDefinition, Rendered } from "../types";
import { button, colors, customId, mention, row, versus } from "../util";

type Choice = "r" | "p" | "s";

interface State {
	playerChoice: Choice | null;
	opponentChoice: Choice | null;
}

const CHOICES: Record<Choice, { emoji: string; label: string }> = {
	r: { emoji: "🌑", label: "Rock" },
	p: { emoji: "📰", label: "Paper" },
	s: { emoji: "✂️", label: "Scissors" },
};

const actionRow = (ctx: Ctx, disabled = false) =>
	row(
		...(Object.keys(CHOICES) as Choice[]).map((key) =>
			button({
				id: customId(ctx, key),
				style: ButtonStyle.Primary,
				emoji: CHOICES[key].emoji,
				label: CHOICES[key].label,
				disabled,
			}),
		),
	);

const embed = (ctx: Ctx) => ({
	title: "Rock Paper Scissors",
	color: colors.blurple,
	footer: versus(ctx),
});

const playing = (ctx: Ctx): Rendered => ({
	embeds: [
		{ ...embed(ctx), description: "Press a button below to make a choice." },
	],
	components: [actionRow(ctx)],
});

const beats = (a: Choice, b: Choice) =>
	(a === "s" && b === "p") ||
	(a === "r" && b === "s") ||
	(a === "p" && b === "r");

const finished = (state: State, ctx: Ctx): Rendered => {
	const { playerChoice, opponentChoice } = state;

	// Both players MUST choose. If one does not, the game is unfinished.
	let description = "The Game went unfinished! No one won the Game!";
	if (playerChoice && opponentChoice) {
		if (playerChoice === opponentChoice) {
			description = "The Game tied! No one won the Game!";
		} else {
			const winner = beats(playerChoice, opponentChoice)
				? ctx.player
				: ctx.opponent;
			description = `**${winner ? mention(winner) : ""}** won the Game! Congratulations!`;
		}
	}

	return {
		embeds: [
			{
				...embed(ctx),
				description,
				fields: [
					{
						name: ctx.player.name,
						value: playerChoice ? CHOICES[playerChoice].emoji : "❔",
						inline: true,
					},
					{ name: "VS", value: "⚡", inline: true },
					{
						name: ctx.opponent?.name ?? "?",
						value: opponentChoice ? CHOICES[opponentChoice].emoji : "❔",
						inline: true,
					},
				],
			},
		],
		components: [actionRow(ctx, true)],
	};
};

export const rockPaperScissors: GameDefinition<State> = {
	versus: true,
	timeoutMs: 60_000,
	notPlayerMessage: (ctx) =>
		`Only ${mention(ctx.player)} and ${ctx.opponent ? mention(ctx.opponent) : ""} can use this menu.`,

	create: () => ({ playerChoice: null, opponentChoice: null }),

	start: (_state, ctx) => playing(ctx),

	click: (state, ctx, userId, action): ClickResult => {
		if (!(action in CHOICES)) return { type: "ack" };
		const choice = action as Choice;

		let chose = false;
		if (userId === ctx.player.id && !state.playerChoice) {
			state.playerChoice = choice;
			chose = true;
		} else if (userId === ctx.opponent?.id && !state.opponentChoice) {
			state.opponentChoice = choice;
			chose = true;
		}

		if (!chose) return { type: "ack" };

		const message = `You choose ${CHOICES[choice].emoji}.`;
		const done = Boolean(state.playerChoice && state.opponentChoice);
		return done
			? { type: "private", message, end: finished(state, ctx) }
			: { type: "private", message };
	},

	timeout: (state, ctx) => finished(state, ctx),
};
