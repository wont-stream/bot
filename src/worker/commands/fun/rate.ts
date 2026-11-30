import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { WorkerCommandOptions } from "../../utility/options";
import { embedReply } from "../../utility/respond";

// Simple djb2 hash. The same input always gives the same rating.
const hash = (input: string) => {
	let value = 5381;
	for (const char of input) {
		value = ((value << 5) + value + char.charCodeAt(0)) >>> 0;
	}
	return value;
};

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("rate")
			.setDescription("Rate anything from 1 to 10.")
			.addStringOption((option) =>
				option
					.setName("thing")
					.setDescription("What should I rate?")
					.setMaxLength(100)
					.setRequired(true),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
): Promise<Response> => {
	const thing = new WorkerCommandOptions(interaction)
		.getString("thing", true)
		.trim();
	const rating = (hash(thing.toLowerCase()) % 10) + 1;

	const embed = new EmbedBuilder()
		.setDescription(`⭐ I rate **${thing}** a **${rating}/10**.`)
		.setColor(0xffd700);

	return embedReply(embed);
};
