import {
	type APIApplicationCommandInteraction,
	InteractionResponseType,
	MessageFlags,
} from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { WorkerCommandOptions } from "../../utility/options";
import { utility as subcommands } from "../registry";

export async function execute(
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> {
	const options = new WorkerCommandOptions(interaction);
	const group = options.getSubcommandGroup();
	const subcommand = options.getSubcommand();

	const load = !group && subcommand ? subcommands[subcommand] : undefined;
	if (load) {
		const { execute } = await load();
		return await execute(interaction, context);
	}

	return Response.json(
		{
			type: InteractionResponseType.ChannelMessageWithSource,
			data: { content: "Unknown subcommand.", flags: MessageFlags.Ephemeral },
		},
		{ status: 400 },
	);
}
