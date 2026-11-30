import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { userMention } from "../../utility/discord";
import { WorkerCommandOptions } from "../../utility/options";
import { embedReply } from "../../utility/respond";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("isgay")
			.setDescription("Determine if a user is gay.")
			.addUserOption((option) =>
				option
					.setName("user")
					.setDescription("The user you wanna question")
					.setRequired(true),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
): Promise<Response> => {
	const user = new WorkerCommandOptions(interaction).getUser("user", true);

	const embed = new EmbedBuilder().setColor(0x00ffb2);

	if (user.id === "1383584342105919559") {
		embed
			.setDescription("Oh please, you don't even need to ask.")
			.setFooter({ text: "🏳️‍🌈🏳️‍🌈🏳️‍🌈" });

		return embedReply(embed);
	}

	embed.setDescription(
		`🏳️‍🌈 ${userMention(user.id)} is **${Math.round(Number.parseFloat(`0.${user.id}`)) ? "gay" : "not gay"}**.`,
	);

	return embedReply(embed);
};
