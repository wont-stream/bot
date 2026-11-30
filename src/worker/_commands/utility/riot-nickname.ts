import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import type { APIApplicationCommandInteraction } from "discord-api-types/v10";
import type { CommandContext } from "../../types";
import { botFetch } from "../../utility/discord";
import { WorkerCommandOptions } from "../../utility/options";
import {
	deferred,
	embedReply,
	errorEmbed,
	getInvoker,
	guildOnly,
} from "../../utility/respond";
import {
	getAuth,
	getToken,
	getUsername,
	NONCE_TTL_SECONDS,
	NoPendingLoginError,
	verifyNonce,
} from "../../utility/riot";

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("riot-nickname")
			.setDescription("Set your nickname to your Riot ID.")
			.addStringOption((option) =>
				option
					.setName("copied-link")
					.setDescription("Paste the link you copied after logging in here.")
					.setRequired(false),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	context: CommandContext,
): Promise<Response> => {
	const guildCommand = guildOnly(interaction);
	if (guildCommand) return embedReply(guildCommand, true);

	const { env } = context;
	const user = getInvoker(interaction);
	const link = new WorkerCommandOptions(interaction).getString(
		"copied-link",
		false,
	);

	if (!link) {
		const auth = await getAuth(env.NONCE_SECRET, user.id);
		const embed = new EmbedBuilder().setDescription(
			[
				`This expires <t:${Math.floor(Date.now() / 1000) + NONCE_TTL_SECONDS}:R>`,
				"You will have to retry if you can't complete it in time.",
				"",
				"",
				`1. Open the [login page](${auth.url}).`,
				"2. Login to your Riot Account.",
				"3. Copy the link you were sent to. **It will look like an error page but that is ok!**",
				"4. Rerun this command, and set the copied-link option to the link you copied.",
				"5. Done!",
				"",
				"",
				"-# We do ***NOT*** store any data.",
				"-# You will need to redo this if you change your Riot username or tag.",
			].join("\n"),
		);
		return embedReply(embed, true);
	}

	let code: string | null = null;
	try {
		code = new URL(link).searchParams.get("code");
	} catch {
		// handled below
	}

	if (!code)
		return embedReply(
			errorEmbed("Something went wrong, did you paste the right link?"),
			true,
		);

	const guildId = interaction.guild_id;

	return deferred(
		interaction,
		context,
		async () => {
			try {
				const { id_token } = await getToken(code);
				await verifyNonce(id_token, env.NONCE_SECRET, user.id);

				const riotTag = getUsername(id_token);

				const res = await botFetch(
					env,
					`/guilds/${guildId}/members/${user.id}`,
					{
						method: "PATCH",
						body: JSON.stringify({ nick: riotTag }),
						reason: "Linked to Riot Account",
					},
				);

				if (res.status === 404)
					return {
						embeds: [
							errorEmbed(
								"Couldn't find you in this server to rename.",
							).toJSON(),
						],
					};

				if (!res.ok)
					return {
						embeds: [
							errorEmbed(
								"I can't change your nickname!\n Check my role position or permissions, or you may be the server owner.",
							).toJSON(),
						],
					};

				return {
					embeds: [
						new EmbedBuilder()
							.setDescription(`Nickname set to \`${riotTag}\`.`)
							.toJSON(),
					],
				};
			} catch (err) {
				const description =
					err instanceof NoPendingLoginError
						? err.message
						: `Failed to link account: ${(err as Error).message}`;
				return { embeds: [errorEmbed(description).toJSON()] };
			}
		},
		true,
	);
};
