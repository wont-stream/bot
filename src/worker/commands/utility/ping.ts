import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import { snowflakeToMs } from "../../utility/discord";
import { embedReply } from "../../utility/respond";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd.setName("ping").setDescription("Check the bot's latency."),
	);
};

// A worker has no gateway, so there is no WebSocket ping.
// Latency is the time between Discord creating the interaction and the worker receiving it.
export const execute = async (
	interaction: APIApplicationCommandInteraction,
): Promise<Response> => {
	const latency = Math.max(0, Date.now() - snowflakeToMs(interaction.id));

	const embed = new EmbedBuilder().setDescription(
		["🏓 **Pong!**", "", `**Latency:** ${latency}ms`].join("\n"),
	);

	return embedReply(embed, true);
};
