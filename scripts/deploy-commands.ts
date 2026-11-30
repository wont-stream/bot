import { existsSync, readdirSync } from "node:fs";
import { SlashCommandBuilder } from "@discordjs/builders";
import {
	ApplicationIntegrationType,
	InteractionContextType,
	type RESTPostAPIApplicationCommandsJSONBody,
} from "discord-api-types/v10";

// Usage:
//   bun run deploy-commands          register in TESTING_GUILD_ID
//   bun run deploy-commands global   register everywhere
//   bun run deploy-commands dry      print the JSON, register nothing (combine with global if needed)

const API = "https://discord.com/api/v10";

// Worker commands. Each group is one top-level command.
// Its subcommands are every file in src/worker/commands/<name>/ except index.ts.
const WORKER_GROUPS = [
	{ name: "fun", description: "Have some fun." },
	{ name: "utility", description: "Snoop around." },
	{ name: "games", description: "Play a game." },
];

type AddSubcommand = (data: SlashCommandBuilder) => void;

const commands: RESTPostAPIApplicationCommandsJSONBody[] = [];

for (const group of WORKER_GROUPS) {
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

	const dir = `./src/worker/commands/${group.name}`;
	const files = readdirSync(dir)
		.filter((file) => file.endsWith(".ts") && file !== "index.ts")
		.sort();

	for (const file of files) {
		const { addSubcommand } = (await import(`../${dir.slice(2)}/${file}`)) as {
			addSubcommand?: AddSubcommand;
		};
		if (!addSubcommand) throw new Error(`${dir}/${file} has no addSubcommand`);
		addSubcommand(data);
	}

	commands.push(data.toJSON());
}

// Commands that still run on the gateway bot (for example games).
// A deploy REPLACES every command, so they MUST be included or they get deleted.
// Skipped when src/commands is gone. A worker group with the same folder name wins.
const GATEWAY_DIR = "./src/commands";
if (existsSync(GATEWAY_DIR)) {
	for (const entry of readdirSync(GATEWAY_DIR, { withFileTypes: true })) {
		if (!entry.isDirectory()) continue;
		// Already built from the worker modules. Do not load the old gateway copy.
		if (WORKER_GROUPS.some((group) => group.name === entry.name)) continue;

		const file = `${GATEWAY_DIR}/${entry.name}/index.ts`;
		if (!existsSync(file)) continue;

		const { data, execute } = (await import(`../${file.slice(2)}`)) as {
			data?: { name: string; toJSON(): RESTPostAPIApplicationCommandsJSONBody };
			execute?: unknown;
		};
		if (!data || !execute) continue;
		if (commands.some((command) => command.name === data.name)) continue;

		commands.push(data.toJSON());
	}
}

const isGlobal = process.argv.includes("global");

// Activity entry point. Global only.
const body = isGlobal
	? [
			{
				name: "launch",
				description: "Launch the activity",
				type: 4,
				handler: 2,
			},
			...commands,
		]
	: commands;

if (process.argv.includes("dry")) {
	console.log(JSON.stringify(body, null, 2));
	console.log(
		`\n${body.length} commands: ${body.map((c) => c.name).join(", ")}`,
	);
	process.exit(0);
}

const { DISCORD_TOKEN, CLIENT_ID, TESTING_GUILD_ID } = process.env;
if (!DISCORD_TOKEN || !CLIENT_ID)
	throw new Error("DISCORD_TOKEN and CLIENT_ID MUST be set.");
if (!isGlobal && !TESTING_GUILD_ID)
	throw new Error("TESTING_GUILD_ID MUST be set unless you pass `global`.");

const url = isGlobal
	? `${API}/applications/${CLIENT_ID}/commands`
	: `${API}/applications/${CLIENT_ID}/guilds/${TESTING_GUILD_ID}/commands`;

console.log(`Started refreshing ${body.length} application (/) commands.`);

const res = await fetch(url, {
	method: "PUT",
	headers: {
		Authorization: `Bot ${DISCORD_TOKEN}`,
		"Content-Type": "application/json",
	},
	body: JSON.stringify(body),
});

if (!res.ok) {
	console.error(`Failed: ${res.status} ${await res.text()}`);
	process.exit(1);
}

const registered = (await res.json()) as { id: string; name: string }[];
console.log(
	`Refreshed ${registered.length} application (/) commands ${isGlobal ? "globally" : "guild-wide"}: ${registered.map((c) => c.name).join(", ")}.`,
);
