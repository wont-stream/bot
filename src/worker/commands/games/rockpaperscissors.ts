import type { SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { startGame } from "../../games/start";
import type { CommandContext } from "../../types";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("rockpaperscissors")
			.setDescription("The Rock Paper Scissors game.")
			.addUserOption((option) =>
				option
					.setName("user")
					.setDescription("The user you wanna play against")
					.setRequired(true),
			),
	);
};

export const execute = (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => startGame(interaction, context, "rockpaperscissors");
