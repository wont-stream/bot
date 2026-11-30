import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { botFetch } from "../../utility/discord";
import { deferred, embedReply, guildOnly } from "../../utility/respond";

interface DisplayNameStyles {
	font_id: number;
	effect_id: number;
	colors: number[];
}

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("apply-style")
			.setDescription("Apply the bot's custom name style"),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => {
	const guildCommand = guildOnly(interaction);
	if (guildCommand) return embedReply(guildCommand, true);

	const guildId = interaction.guild_id ?? "0";

	return deferred(
		interaction,
		context,
		async () => {
			const res = await botFetch(
				context.env,
				`/guilds/${guildId}/members/@me`,
				{
					method: "PATCH",
					body: JSON.stringify({
						display_name_font_id: 10,
						display_name_effect_id: 3,
						display_name_colors: [16777215],
					}),
				},
			);

			const payload = res.ok
				? (
						(await res.json()) as {
							display_name_styles: DisplayNameStyles | null;
						}
					).display_name_styles
				: { status: res.status, error: await res.text() };

			const embed = new EmbedBuilder()
				.setTitle("Something went wrong!")
				.setDescription(
					`Send this error in the [support server](https://discord.gg/)\n\n${btoa(JSON.stringify(payload))}`,
				);

			const styles = payload as Partial<DisplayNameStyles> | null;
			if (res.ok && styles?.colors && styles.effect_id && styles.font_id) {
				embed.setTitle(null).setDescription("Done!");
			}

			return { embeds: [embed.toJSON()] };
		},
		true,
	);
};
