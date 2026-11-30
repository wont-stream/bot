import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { embedReply } from "../../utility/respond";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd.setName("coinflip").setDescription("Flip a coin."),
	);
};

export const execute = async (
	_interaction: APIApplicationCommandInteraction,
): Promise<Response> => {
	const embed = new EmbedBuilder()
		.setDescription(
			`🪙 **${Math.round(Math.random()) ? "It's heads" : "It's tails"}**`,
		)
		.setColor(0xffff00);

	return embedReply(embed);
};
