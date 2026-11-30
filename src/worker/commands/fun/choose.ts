import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import {
	type APIApplicationCommandInteraction,
	InteractionResponseType,
	MessageFlags,
} from "discord-api-types/v10";
import { WorkerCommandOptions } from "../../utility/options";

const MAX_OPTIONS = 25;

const invalidEmbed = new EmbedBuilder()
	.setDescription(
		[
			"-# I need at least 2 options, separated by commas.",
			`-# Maximum: ${MAX_OPTIONS} options.`,
		].join("\n"),
	)
	.setColor(0x800000);

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("choose")
			.setDescription("Pick one option from a list.")
			.addStringOption((option) =>
				option
					.setName("options")
					.setDescription(
						"Options separated by commas, for example: pizza, tacos, sushi",
					)
					.setMaxLength(500)
					.setRequired(true),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
): Promise<Response> => {
	const workerOptions = new WorkerCommandOptions(interaction);
	const rawOptions = workerOptions.getString("options", true);

	const options = rawOptions
		.split(",")
		.map((option) => option.trim())
		.filter(Boolean);

	if (options.length < 2 || options.length > MAX_OPTIONS) {
		return Response.json({
			type: InteractionResponseType.ChannelMessageWithSource,
			data: {
				embeds: [invalidEmbed.toJSON()],
				flags: MessageFlags.Ephemeral,
			},
		});
	}

	const choice = options[Math.floor(Math.random() * options.length)];

	const embed = new EmbedBuilder()
		.setAuthor({ name: "I choose..." })
		.setDescription(
			[`🤔 **${choice}**`, "", "", `-# From: ${options.join(", ")}`].join("\n"),
		)
		.setTimestamp();

	return Response.json({
		type: InteractionResponseType.ChannelMessageWithSource,
		data: {
			embeds: [embed.toJSON()],
		},
	});
};
