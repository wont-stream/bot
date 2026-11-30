import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { avatarUrl } from "../../utility/discord";
import { WorkerCommandOptions } from "../../utility/options";
import { embedReply, getInvoker } from "../../utility/respond";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("avatar")
			.setDescription("Show a user's avatar.")
			.addUserOption((option) =>
				option
					.setName("user")
					.setDescription("The user whose avatar you want. Defaults to you.")
					.setRequired(false),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
): Promise<Response> => {
	const user =
		new WorkerCommandOptions(interaction).getUser("user", false) ??
		getInvoker(interaction);

	const links = (["png", "jpg", "webp"] as const).map(
		(extension) =>
			`[${extension.toUpperCase()}](${avatarUrl(user, { extension, size: 4096 })})`,
	);

	const embed = new EmbedBuilder()
		.setTitle(`${user.global_name || user.username}'s Avatar`)
		.setDescription(links.join(" • "))
		.setImage(avatarUrl(user, { size: 1024 }));

	return embedReply(embed);
};
