import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { customAvatarUrl, userMention } from "../../utility/discord";
import { getTimezoneTimestamps } from "../../utility/getTimezoneTimestamps";
import { WorkerCommandOptions } from "../../utility/options";
import { deferred } from "../../utility/respond";

type TimezoneResponse = {
	user?: { id: string; username: string };
	timezone: string;
	message?: string;
};

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("timezone")
			.setDescription("Check someones timezone.")
			.addUserOption((option) =>
				option
					.setName("user")
					.setDescription("The user whose timezone you want to check.")
					.setRequired(true),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => {
	const user = new WorkerCommandOptions(interaction).getUser("user", true);

	return deferred(interaction, context, async () => {
		const req = await fetch(
			`https://timezone.creations.works/v1/get?id=${user.id}`,
		);
		const res = (await req.json()) as TimezoneResponse;

		if (res?.message || !res?.user)
			return {
				content: `${userMention(user.id)} isn't setup with TimezoneDB, tell them to signup and set their timezone!\n<https://timezone.creations.works/v1/auth/discord?redirect=/>`,
			};

		const timestamps = getTimezoneTimestamps(res.timezone);

		const embed = new EmbedBuilder()
			.setTitle(`${user.global_name || user.username}'s Timezone`)
			.setURL(`https://discord.com/users/${user.id}`)
			.addFields(
				{ name: "Timezone", value: res.timezone },
				{ name: "Midnight", value: timestamps.midnight, inline: true },
				{ name: "Current Time", value: timestamps.current, inline: true },
			)
			.setThumbnail(customAvatarUrl(user))
			.setFooter({
				text: "Powered by TimezoneDB",
				iconURL: "https://heliopolis.live/atums.png",
			})
			.setTimestamp();

		return { embeds: [embed.toJSON()] };
	});
};
