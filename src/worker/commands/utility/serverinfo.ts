import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type {
	APIApplicationCommandInteraction,
	APIChannel,
	APIGuild,
} from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import {
	botFetch,
	guildIconUrl,
	snowflakeToUnix,
	timestamp,
	userMention,
} from "../../utility/discord";
import {
	deferred,
	embedReply,
	errorEmbed,
	guildOnly,
} from "../../utility/respond";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("serverinfo")
			.setDescription("Show information about this server."),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => {
	const guildCommand = guildOnly(interaction);
	if (guildCommand) return embedReply(guildCommand, true);

	const guildId = interaction.guild_id as string;

	return deferred(interaction, context, async () => {
		const [guildRes, channelsRes] = await Promise.all([
			botFetch(context.env, `/guilds/${guildId}?with_counts=true`),
			botFetch(context.env, `/guilds/${guildId}/channels`),
		]);

		// The bot MUST be in the server to read it (not the case for user installs).
		if (!guildRes.ok)
			return {
				embeds: [
					errorEmbed(
						"-# I need to be added to this server to show its info.",
					).toJSON(),
				],
			};

		const guild = (await guildRes.json()) as APIGuild & {
			approximate_member_count?: number;
		};
		const channels = channelsRes.ok
			? ((await channelsRes.json()) as APIChannel[])
			: [];

		const created = snowflakeToUnix(guild.id);

		const embed = new EmbedBuilder()
			.setTitle(guild.name)
			.setThumbnail(guildIconUrl(guild))
			.addFields(
				{ name: "Owner", value: userMention(guild.owner_id), inline: true },
				{
					name: "Members",
					value: (guild.approximate_member_count ?? 0).toLocaleString(),
					inline: true,
				},
				{ name: "Channels", value: String(channels.length), inline: true },
				{ name: "Roles", value: String(guild.roles.length), inline: true },
				{
					name: "Boosts",
					value: `${guild.premium_subscription_count ?? 0} (Tier ${guild.premium_tier})`,
					inline: true,
				},
				{
					name: "Created",
					value: `${timestamp(created, "F")}\n${timestamp(created, "R")}`,
				},
			)
			.setFooter({ text: `ID: ${guild.id}` });

		return { embeds: [embed.toJSON()] };
	});
};
