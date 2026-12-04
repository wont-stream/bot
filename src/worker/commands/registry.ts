import type { SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../types";

/**
 * The single list of commands. The router, `deploy-commands`, and the website
 * (`/api/commands`) all read it. To add a command: create its file, then add one line here.
 */

export interface Subcommand {
	addSubcommand: (data: SlashCommandBuilder) => void;
	execute: (
		interaction: APIApplicationCommandInteraction,
		context: CommandContext,
	) => Promise<Response>;
}

export type Loader = () => Promise<Subcommand>;

export const fun: Record<string, Loader> = {
	"8ball": () => import("./fun/8ball"),
	choose: () => import("./fun/choose"),
	coinflip: () => import("./fun/coinflip"),
	commit: () => import("./fun/commit"),
	decision: () => import("./fun/decision"),
	isgay: () => import("./fun/isgay"),
	rate: () => import("./fun/rate"),
	roll: () => import("./fun/roll"),
	ship: () => import("./fun/ship"),
	song: () => import("./fun/song"),
};

export const utility: Record<string, Loader> = {
	"apply-style": () => import("./utility/apply-style"),
	avatar: () => import("./utility/avatar"),
	botinfo: () => import("./utility/botinfo"),
	ping: () => import("./utility/ping"),
	"riot-nickname": () => import("./utility/riot-nickname"),
	serverinfo: () => import("./utility/serverinfo"),
	timezone: () => import("./utility/timezone"),
	userinfo: () => import("./utility/userinfo"),
};

export const games: Record<string, Loader> = {
	"2048": () => import("./games/2048"),
	connectfour: () => import("./games/connectfour"),
	flood: () => import("./games/flood"),
	memorymatcher: () => import("./games/memorymatcher"),
	minesweeper: () => import("./games/minesweeper"),
	rockpaperscissors: () => import("./games/rockpaperscissors"),
	tictactoe: () => import("./games/tictactoe"),
};

export interface CommandGroup {
	name: string;
	description: string;
	subcommands: Record<string, Loader>;
}

export const groups: CommandGroup[] = [
	{ name: "fun", description: "Have some fun.", subcommands: fun },
	{ name: "utility", description: "Snoop around.", subcommands: utility },
	{ name: "games", description: "Play a game.", subcommands: games },
];
