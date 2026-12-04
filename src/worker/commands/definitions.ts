import { SlashCommandBuilder } from "@discordjs/builders";
import {
	ApplicationIntegrationType,
	InteractionContextType,
} from "discord-api-types/v10";
import { type CommandGroup, groups } from "./registry";

/** Builds one top-level command with all its subcommands. */
export const buildGroup = async (group: CommandGroup) => {
	const data = new SlashCommandBuilder()
		.setName(group.name)
		.setDescription(group.description)
		.setIntegrationTypes(
			ApplicationIntegrationType.GuildInstall,
			ApplicationIntegrationType.UserInstall,
		)
		.setContexts(
			InteractionContextType.BotDM,
			InteractionContextType.Guild,
			InteractionContextType.PrivateChannel,
		);

	for (const load of Object.values(group.subcommands)) {
		(await load()).addSubcommand(data);
	}

	return data;
};

export const buildAll = () => Promise.all(groups.map(buildGroup));
