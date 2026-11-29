import {
    InteractionResponseType,
    type APIApplicationCommandInteraction,
} from "discord-api-types/v10";
import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import { WorkerCommandOptions } from "../../utility/options";
import { getResp } from "../../../util/8ball";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("8ball")
			.setDescription("Shake the magic 8ball")
			.addStringOption((option) =>
				option
					.setName("question")
					.setDescription("Ask the magic 8-ball a question")
					.setRequired(true),
			),
	);
};

export const execute = async (
    interaction: APIApplicationCommandInteraction,
): Promise<Response> => {
    const options = new WorkerCommandOptions(interaction);
    const question = options.getString("question", true);
    const response = getResp(question);

    const embed = new EmbedBuilder()
        .setAuthor({
            name: "The results are in 👀",
        })
        .setDescription(`🎱 **${question}**\n\n🔮 **${response}**`)
        .setTimestamp();

    return Response.json({
        type: InteractionResponseType.ChannelMessageWithSource,
        data: {
            embeds: [embed.toJSON()],
        },
    });
};