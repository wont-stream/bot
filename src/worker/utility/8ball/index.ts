import { answers, decisions } from "./answers";

type ResponseType = "8ball" | "decision";

export const getResp = (question: string, type: ResponseType) => {
	const normalized = question.toLowerCase().trim();

	const positiveWords = [
		"will",
		"can",
		"good",
		"success",
		"win",
		"work",
		"love",
		"happy",
		"pass",
		"yes",
		"best",
		"better",
		"help",
		"lucky",
	];

	const negativeWords = [
		"fail",
		"bad",
		"lose",
		"hate",
		"break",
		"wrong",
		"awful",
		"terrible",
		"no",
		"worst",
		"worse",
		"dead",
		"ruin",
		"failed",
	];

	const positive = positiveWords.filter((word) =>
		normalized.includes(word),
	).length;

	const negative = negativeWords.filter((word) =>
		normalized.includes(word),
	).length;

	const bias = positive - negative;
	const pool = type === "8ball" ? answers : decisions;

	// Generate deterministic randomness from the question.
	let hash = 0;

	for (let i = 0; i < normalized.length; i++) {
		hash = (hash << 5) - hash + normalized.charCodeAt(i);
		hash |= 0;
	}

	const random = (hash >>> 0) / 4_294_967_296;

	// Apply sentiment-based weighting.
	const weightedAnswers = pool.map((answer) => {
		let weight = answer.weight;

		if (bias !== 0) {
			const strength = Math.min(Math.abs(bias), 5) * 0.15;

			if (bias > 0 && answer.sentiment === "positive") {
				weight *= 1 + strength;
			}

			if (bias < 0 && answer.sentiment === "negative") {
				weight *= 1 + strength;
			}

			if (bias > 0 && answer.sentiment === "negative") {
				weight *= 1 - strength * 0.5;
			}

			if (bias < 0 && answer.sentiment === "positive") {
				weight *= 1 - strength * 0.5;
			}
		}

		return {
			text: answer.text,
			weight: Math.max(weight, 0),
		};
	});

	const totalWeight = weightedAnswers.reduce(
		(total, answer) => total + answer.weight,
		0,
	);

	let value = random * totalWeight;

	for (const answer of weightedAnswers) {
		value -= answer.weight;

		if (value < 0) {
			return answer.text;
		}
	}

	return weightedAnswers.at(-1)?.text ?? "Unable to decide.";
};
