import { EmbedBuilder, type SlashCommandBuilder } from "@discordjs/builders";
import {
	type APIApplicationCommandInteraction,
	InteractionResponseType,
	MessageFlags,
} from "discord-api-types/v10";
import waveforms from "../../../../db/waveforms.json";
import type { CommandContext } from "../../types";
import { WorkerCommandOptions } from "../../utility/options";
import { embedReply } from "../../utility/respond";

const Versions = Object.keys(waveforms);

const choices = [
	{ name: "Pink Blush HQ", value: "pbhq" },
	{ name: "Pink Blush LQ", value: "pblq" },
	{ name: "Rollerskate HQ", value: "rlrsk8hq" },
	{ name: "Rollerskate LQ", value: "rlrsk8lq" },
];

const invalid = new EmbedBuilder().setDescription("-# Invalid Option");
const unavailable = new EmbedBuilder().setDescription(
	"-# This audio is unavailable. Try again later.",
);

export const addSubcommand = (data: SlashCommandBuilder) => {
	data.addSubcommand((cmd) =>
		cmd
			.setName("song")
			.setDescription(
				"Get one of the wonderful song covers made by the bot creator",
			)
			.addStringOption((option) =>
				option
					.setName("version")
					.setDescription("Which version would you like to hear?")
					.setChoices(...choices),
			),
	);
};

export const execute = async (
	interaction: APIApplicationCommandInteraction,
	{ env }: CommandContext,
): Promise<Response> => {
	const version =
		new WorkerCommandOptions(interaction).getString("version", false) ?? "pblq";

	if (!Versions.includes(version)) return embedReply(invalid, true);

	// Audio lives in R2. A worker has no local files.
	const object = await env.AUDIO.get(`${version}.opus`);
	if (!object) return embedReply(unavailable, true);

	// Files in an interaction response MUST use multipart/form-data.
	const form = new FormData();
	form.append(
		"payload_json",
		JSON.stringify({
			type: InteractionResponseType.ChannelMessageWithSource,
			data: {
				flags: MessageFlags.IsVoiceMessage,
				attachments: [
					{
						id: 0,
						filename: "voice-message.opus",
						duration_secs: 0,
						waveform: waveforms[version as keyof typeof waveforms],
					},
				],
			},
		}),
	);
	form.append(
		"files[0]",
		new Blob([await object.arrayBuffer()], { type: "audio/ogg" }),
		"voice-message.opus",
	);

	return new Response(form);
};
