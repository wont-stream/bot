import type { SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { startGame } from "../../games/start";
import type { CommandContext } from "../../types";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("flood")
			.setDescription(
				"A game where the player needs to make the whole board a single emoji.",
			),
	);
};

export const execute = (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => startGame(interaction, context, "flood");
