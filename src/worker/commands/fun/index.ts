import {
	type APIApplicationCommandInteraction,
	InteractionResponseType,
	MessageFlags,
} from "discord-api-types/v10";
import { WorkerCommandOptions } from "../../utility/options";

export async function execute(
	interaction: APIApplicationCommandInteraction,
): Promise<Response> {
	const options = new WorkerCommandOptions(interaction);
	const group = options.getSubcommandGroup();
	const subcommand = options.getSubcommand();

	if (!group && subcommand === "choose") {
		const { execute } = await import("./choose");
		return await execute(interaction);
	}

	if (!group && subcommand === "8ball") {
		const { execute } = await import("./8ball");
		return await execute(interaction);
	}

	return Response.json(
		{
			type: InteractionResponseType.ChannelMessageWithSource,
			data: { content: "Unknown subcommand.", flags: MessageFlags.Ephemeral },
		},
		{ status: 400 },
	);
}