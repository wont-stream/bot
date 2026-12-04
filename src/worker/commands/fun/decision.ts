import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { getResp } from "../../utility/8ball";
import { WorkerCommandOptions } from "../../utility/options";
import { deferred } from "../../utility/respond";

type Answer = "yes" | "no" | "maybe";

const COLORS: Record<Answer, number> = {
	yes: 0x57f287,
	no: 0xed4245,
	maybe: 0xfee75c,
};

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("decision")
			.setDescription("Let fate decide: yes, no, or maybe.")
			.addStringOption((option) =>
				option
					.setName("question")
					.setDescription("The question you want answered.")
					.setMaxLength(200)
					.setRequired(true),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => {
	const question = new WorkerCommandOptions(interaction)
		.getString("question", true)
		?.trim();

	return deferred(interaction, context, async () => {
		const decision = getResp(question, "decision") as Answer;

		const embed = new EmbedBuilder()
			.setTitle(decision.toUpperCase())
			.setColor(COLORS[decision]);

		if (question) embed.setDescription(`**${question}**`);

		return { embeds: [embed.toJSON()] };
	});
};
