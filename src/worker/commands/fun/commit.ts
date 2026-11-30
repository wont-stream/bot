import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { deferred } from "../../utility/respond";

type Source = "whatthecommit" | "default";

interface CommitMessage {
	message: string;
	source: Source;
}

const API_URL = "https://whatthecommit.com/index.txt";
const API_TIMEOUT_MS = 5000;
const MAX_LENGTH = 500;
const LAST_RESORT = "fix stuff";

const clean = (text: string) =>
	text.replaceAll("```", "'''").trim().slice(0, MAX_LENGTH);

const fromApi = async (): Promise<string | null> => {
	try {
		const response = await fetch(API_URL, {
			signal: AbortSignal.timeout(API_TIMEOUT_MS),
		});
		if (!response.ok) return null;

		const message = clean(await response.text());
		return message || null;
	} catch {
		return null;
	}
};

// A worker has no local git repo, so the "local repo" fallback is gone.
const getCommitMessage = async (): Promise<CommitMessage> => {
	const api = await fromApi();
	if (api) return { message: api, source: "whatthecommit" };

	return { message: LAST_RESORT, source: "default" };
};

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd.setName("commit").setDescription("Get a random git commit message."),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> =>
	deferred(interaction, context, async () => {
		const { message, source } = await getCommitMessage();

		const embed = new EmbedBuilder()
			.setDescription(
				`\`\`\`\ngit commit -m "${message.replaceAll('"', "'")}"\n\`\`\``,
			)
			.setFooter({ text: `Source: ${source}` });

		return { embeds: [embed.toJSON()] };
	});
