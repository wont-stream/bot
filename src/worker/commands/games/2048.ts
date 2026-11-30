import type { SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { startGame } from "../../games/start";
import type { CommandContext } from "../../types";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("2048")
			.setDescription(
				"A game where the player needs to merge numbers until reaching 2048.",
			),
	);
};

export const execute = (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => startGame(interaction, context, "2048");
