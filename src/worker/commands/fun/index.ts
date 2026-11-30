import {
	type APIApplicationCommandInteraction,
	InteractionResponseType,
	MessageFlags,
} from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { WorkerCommandOptions } from "../../utility/options";

type Subcommand = {
	execute: (
		interaction: APIApplicationCommandInteraction,
		context: CommandContext,
	) => Promise<Response>;
};

const subcommands: Record<string, () => Promise<Subcommand>> = {
	"8ball": () => import("./8ball"),
	choose: () => import("./choose"),
	coinflip: () => import("./coinflip"),
	commit: () => import("./commit"),
	decision: () => import("./decision"),
	isgay: () => import("./isgay"),
	rate: () => import("./rate"),
	roll: () => import("./roll"),
	ship: () => import("./ship"),
	song: () => import("./song"),
};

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
