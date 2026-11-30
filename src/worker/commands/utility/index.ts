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
	"apply-style": () => import("./apply-style"),
	avatar: () => import("./avatar"),
	botinfo: () => import("./botinfo"),
	ping: () => import("./ping"),
	"riot-nickname": () => import("./riot-nickname"),
	serverinfo: () => import("./serverinfo"),
	timezone: () => import("./timezone"),
	userinfo: () => import("./userinfo"),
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
