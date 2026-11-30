import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../types";

/** Create the game room and let it answer the slash command. */
export const startGame = async (
	interaction: APIApplicationCommandInteraction,
	{ env }: CommandContext,
	game: string,
): Promise<Response> => {
	const stub = env.GAMES.get(env.GAMES.idFromName(interaction.id));
	const response = await stub.fetch("https://game/start", {
		method: "POST",
		body: JSON.stringify({ interaction, game }),
	});
	return response as unknown as Response;
};

/** Send a button click to its game room. */
export const clickGame = async (
	interaction: { data: { custom_id: string } },
	{ env }: CommandContext,
): Promise<Response> => {
	const id = interaction.data.custom_id.split(":")[1];
	if (!id) return new Response("Bad custom_id", { status: 400 });

	const stub = env.GAMES.get(env.GAMES.idFromName(id));
	const response = await stub.fetch("https://game/click", {
		method: "POST",
		body: JSON.stringify({ interaction }),
	});
	return response as unknown as Response;
};
