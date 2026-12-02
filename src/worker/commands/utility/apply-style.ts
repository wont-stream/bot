import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { deferred, embedReply, guildOnly } from "../../utility/respond";
import { applyStyle, type DisplayNameStyles } from "../../utility/style";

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
			const result = await applyStyle(context.env, guildId);
			const payload = result.ok
				? result.styles
				: { status: result.status, error: result.error };

			const embed = new EmbedBuilder()
				.setTitle("Something went wrong!")
				.setDescription(
					`Send this error in the [support server](https://discord.gg/)\n\n${btoa(JSON.stringify(payload))}`,
				);

			const styles = payload as Partial<DisplayNameStyles> | null;
			if (result.ok && styles?.colors && styles.effect_id && styles.font_id) {
				embed.setTitle(null).setDescription("Done!");
			}

			return { embeds: [embed.toJSON()] };
		},
		true,
	);
};
