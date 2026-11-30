import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import {
	type APIApplicationCommandInteraction,
	type APIUser,
	UserFlags,
} from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import {
	avatarUrl,
	bannerUrl,
	botFetch,
	isoToUnix,
	snowflakeToUnix,
	timestamp,
} from "../../utility/discord";
import { WorkerCommandOptions } from "../../utility/options";
import { deferred, getInvoker } from "../../utility/respond";

const formatBadge = (name: string) =>
	name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");

const getBadges = (flags: number) =>
	Object.entries(UserFlags)
		.filter(
			([, value]) =>
				typeof value === "number" && value !== 0 && (flags & value) === value,
		)
		.map(([name]) => formatBadge(name));

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("userinfo")
			.setDescription("Show information about a user.")
			.addUserOption((option) =>
				option
					.setName("user")
					.setDescription("The user you want to look up. Defaults to you.")
					.setRequired(false),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => {
	const options = new WorkerCommandOptions(interaction);
	const invoker = getInvoker(interaction);
	const target = options.getUser("user", false) ?? invoker;

	const member =
		target.id === invoker.id ? interaction.member : options.getMember("user");

	return deferred(interaction, context, async () => {
		// Fetch is REQUIRED to get the banner and accent color.
		const fetched = await botFetch(context.env, `/users/${target.id}`)
			.then((res) => (res.ok ? (res.json() as Promise<APIUser>) : target))
			.catch(() => target);
		const user = { ...target, ...fetched };

		const badges = getBadges(user.public_flags ?? 0);
		const created = snowflakeToUnix(user.id);

		const embed = new EmbedBuilder()
			.setTitle(`${user.global_name || user.username}`)
			.setURL(`https://discord.com/users/${user.id}`)
			.setThumbnail(avatarUrl(user, { size: 512 }))
			.setColor(user.accent_color ?? null)
			.addFields(
				{ name: "Username", value: user.username, inline: true },
				{ name: "ID", value: user.id, inline: true },
				{ name: "Bot", value: user.bot ? "Yes" : "No", inline: true },
				{
					name: "Account Created",
					value: `${timestamp(created, "f")}\n${timestamp(created, "R")}`,
				},
			);

		if (member?.joined_at) {
			const joined = isoToUnix(member.joined_at);
			embed.addFields(
				{
					name: "Joined Server",
					value: `${timestamp(joined, "f")}\n${timestamp(joined, "R")}`,
				},
				{
					// The @everyone role is not in this list, so no "- 1" needed.
					name: "Roles",
					value: String(member.roles.length),
					inline: true,
				},
			);
		}

		if (badges.length) {
			embed.addFields({ name: "Badges", value: badges.join(", ") });
		}

		const banner = bannerUrl(user);
		if (banner) embed.setImage(banner);

		return { embeds: [embed.toJSON()] };
	});
};
