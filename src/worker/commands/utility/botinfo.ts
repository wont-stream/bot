import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type {
	APIApplicationCommandInteraction,
	APIUser,
} from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { avatarUrl, botFetch } from "../../utility/discord";
import { deferred } from "../../utility/respond";

interface ApplicationInfo {
	approximate_guild_count?: number;
	approximate_user_install_count?: number;
}

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd.setName("botinfo").setDescription("Show information about the bot."),
	);
};

// A worker has no gateway: no shards, uptime, or member cache.
// Counts come from the REST API and are approximate.
export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> =>
	deferred(interaction, context, async () => {
		const [appRes, userRes] = await Promise.all([
			botFetch(context.env, "/applications/@me"),
			botFetch(context.env, "/users/@me"),
		]);
		if (!appRes.ok || !userRes.ok) throw new Error("Discord API error");

		const app = (await appRes.json()) as ApplicationInfo;
		const bot = (await userRes.json()) as APIUser;

		const embed = new EmbedBuilder()
			.setTitle(bot.username)
			.setThumbnail(avatarUrl(bot, { size: 512 }))
			.addFields(
				{
					name: "Servers",
					value: (app.approximate_guild_count ?? 0).toLocaleString(),
					inline: true,
				},
				{
					name: "User Installs",
					value: (app.approximate_user_install_count ?? 0).toLocaleString(),
					inline: true,
				},
				{ name: "Runtime", value: "Cloudflare Workers", inline: true },
			)
			.setTimestamp();

		return { embeds: [embed.toJSON()] };
	});
