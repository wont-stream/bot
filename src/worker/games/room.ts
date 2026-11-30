import type { DurableObjectState } from "@cloudflare/workers-types";
import {
	type APIApplicationCommandInteraction,
	type APIMessageComponentInteraction,
	type APIUser,
	InteractionResponseType,
} from "discord-api-types/v10";
import type { Env } from "../types";
import { avatarUrl } from "../utility/discord";
import { WorkerCommandOptions } from "../utility/options";
import {
	ack,
	callback,
	privateMessage,
	toBody,
	toPayload,
	update,
} from "./message";
import { games, versusNames } from "./registry";
import type { Ctx, Player, Rendered } from "./types";
import { noResponse, REQUEST_TIMEOUT_MS, rejected, request } from "./versus";

type Phase = "request" | "playing";

interface GameRecord {
	id: string;
	game: string;
	phase: Phase;
	player: Player;
	opponent: Player | null;
	data: unknown;
	/** When the game ends if nobody clicks. */
	expiresAt: number;
	appId: string;
	/** Token of the latest interaction whose `@original` is the game message. Valid 15 minutes. */
	msgToken: string;
	msgTokenAt: number;
	channelId?: string;
	messageId?: string;
}

const KEY = "game";
const API = "https://discord.com/api/v10";
// A token lasts 15 minutes. Stop using it a minute early.
const TOKEN_LIFETIME_MS = 14 * 60_000;

const toPlayer = (user: APIUser): Player => ({
	id: user.id,
	name: user.global_name || user.username,
	avatar: avatarUrl(user, { size: 128 }),
});

const userOf = (interaction: {
	member?: { user: APIUser };
	user?: APIUser;
}) => {
	const user = interaction.member?.user ?? interaction.user;
	if (!user) throw new Error("Interaction has no user");
	return user;
};

/**
 * One Durable Object per game. It runs one request at a time, so two players
 * can not break the state. Its alarm ends the game when nobody clicks.
 */
export class GameRoom {
	constructor(
		private readonly state: DurableObjectState,
		private readonly env: Env,
	) {}

	async fetch(request: Request): Promise<Response> {
		const path = new URL(request.url).pathname;
		const body = (await request.json()) as {
			interaction: APIApplicationCommandInteraction &
				APIMessageComponentInteraction;
			game?: string;
		};

		return this.state.blockConcurrencyWhile(async () => {
			if (path === "/start" && body.game)
				return this.start(body.interaction, body.game);
			if (path === "/click") return this.click(body.interaction);
			return new Response("Not found", { status: 404 });
		});
	}

	async alarm(): Promise<void> {
		await this.state.blockConcurrencyWhile(async () => {
			const record = await this.load();
			if (!record) return;

			if (Date.now() < record.expiresAt) {
				await this.state.storage.setAlarm(record.expiresAt);
				return;
			}

			const render = await this.timeoutRender(record);
			await this.end();
			await this.editMessage(record, render).catch(() => undefined);
		});
	}

	// ---- start ----

	private async start(
		interaction: APIApplicationCommandInteraction,
		game: string,
	): Promise<Response> {
		const definition = games[game];
		if (!definition) return privateMessage("Unknown game.");

		const player = toPlayer(userOf(interaction));
		const opponent = definition.versus
			? toPlayer(new WorkerCommandOptions(interaction).getUser("user", true))
			: null;

		const now = Date.now();
		const record: GameRecord = {
			id: interaction.id,
			game,
			phase: definition.versus ? "request" : "playing",
			player,
			opponent,
			data: definition.create(),
			expiresAt:
				now + (definition.versus ? REQUEST_TIMEOUT_MS : definition.timeoutMs),
			appId: interaction.application_id,
			msgToken: interaction.token,
			msgTokenAt: now,
			channelId: interaction.channel?.id ?? interaction.channel_id,
		};

		await this.save(record);

		const render =
			record.phase === "request"
				? request(this.ctx(record), versusNames[game] ?? game)
				: await definition.start(record.data, this.ctx(record));

		return callback(InteractionResponseType.ChannelMessageWithSource, render);
	}

	// ---- click ----

	private async click(
		interaction: APIMessageComponentInteraction,
	): Promise<Response> {
		const record = await this.load();
		if (!record) return privateMessage("This game has ended.");

		const definition = games[record.game];
		if (!definition) return privateMessage("This game has ended.");

		const ctx = this.ctx(record);
		const userId = userOf(interaction).id;
		const action = interaction.data.custom_id.split(":").slice(2).join(":");

		record.channelId = interaction.channel_id ?? record.channelId;
		record.messageId = interaction.message.id;

		// The alarm is late or missing. End the game now.
		if (Date.now() >= record.expiresAt) {
			const render = await this.timeoutRender(record);
			await this.end();
			return update(render);
		}

		// The invite step.
		if (record.phase === "request") {
			if (userId !== record.opponent?.id) return ack(); // not the opponent

			if (action === "reject") {
				await this.end();
				return update(rejected(ctx, versusNames[record.game] ?? record.game));
			}
			if (action !== "accept") return ack();

			record.phase = "playing";
			record.expiresAt = Date.now() + definition.timeoutMs;
			this.touchToken(record, interaction);
			await this.save(record);

			const render = await definition.start(record.data, ctx);
			return update({ ...render, content: "" });
		}

		// Any click keeps the game alive.
		record.expiresAt = Date.now() + definition.timeoutMs;

		if (userId !== record.player.id && userId !== record.opponent?.id) {
			await this.save(record);
			return privateMessage(definition.notPlayerMessage(ctx));
		}

		const result = await definition.click(record.data, ctx, userId, action);

		switch (result.type) {
			case "deny":
				await this.save(record);
				return privateMessage(result.message);

			case "ack":
				this.touchToken(record, interaction);
				await this.save(record);
				return ack();

			case "update":
				if (result.end) {
					await this.end();
				} else {
					this.touchToken(record, interaction);
					await this.save(record);
				}
				return update(result.render);

			case "private":
				if (result.end) {
					await this.end();
					await this.editMessage(record, result.end).catch(() => undefined);
				} else {
					await this.save(record);
				}
				return privateMessage(result.message);
		}
	}

	// ---- helpers ----

	private ctx(record: GameRecord): Ctx {
		return { id: record.id, player: record.player, opponent: record.opponent };
	}

	private timeoutRender(record: GameRecord): Promise<Rendered> | Rendered {
		if (record.phase === "request") return noResponse(this.ctx(record));
		return (games[record.game] as (typeof games)[string]).timeout(
			record.data,
			this.ctx(record),
		);
	}

	/** Remember a token that can edit the game message. */
	private touchToken(
		record: GameRecord,
		interaction: APIMessageComponentInteraction,
	) {
		record.msgToken = interaction.token;
		record.msgTokenAt = Date.now();
	}

	private async load() {
		return await this.state.storage.get<GameRecord>(KEY);
	}

	private async save(record: GameRecord) {
		await this.state.storage.put(KEY, record);
		await this.state.storage.setAlarm(record.expiresAt);
	}

	private async end() {
		await this.state.storage.deleteAlarm();
		await this.state.storage.deleteAll();
	}

	/** Edit the game message without a click. Used for timeouts and for the end of RPS. */
	private async editMessage(record: GameRecord, render: Rendered) {
		const { body, headers } = toBody(toPayload(render), render.files);

		if (Date.now() - record.msgTokenAt < TOKEN_LIFETIME_MS) {
			await fetch(
				`${API}/webhooks/${record.appId}/${record.msgToken}/messages/@original`,
				{ method: "PATCH", headers, body },
			);
			return;
		}

		// The token is too old. Edit as the bot. This needs the bot in the channel.
		if (record.channelId && record.messageId) {
			await fetch(
				`${API}/channels/${record.channelId}/messages/${record.messageId}`,
				{
					method: "PATCH",
					headers: {
						...headers,
						Authorization: `Bot ${this.env.DISCORD_TOKEN}`,
					},
					body,
				},
			);
		}
	}
}
