import type {
	ExecutionContext,
	Request as WorkerRequest,
} from "@cloudflare/workers-types";
import {
	type APIInteraction,
	InteractionResponseType,
	InteractionType,
} from "discord-api-types/v10";
import { verifyKey } from "discord-interactions";
import { receiveWebhookEvent } from "./events";
import { handleApi } from "./site/api";
import type { Env } from "./types";

// Durable Objects MUST be exported from the entry file.
export { GameRoom } from "./games/room";

/** Returns the body when the signature is valid, or null. */
async function verifyDiscordRequest(
	request: WorkerRequest,
	env: Env,
): Promise<string | null> {
	const signature = request.headers.get("x-signature-ed25519");
	const timestamp = request.headers.get("x-signature-timestamp");

	const body = await request.text();

	const isValidRequest =
		signature &&
		timestamp &&
		(await verifyKey(body, signature, timestamp, env.DISCORD_PUBLIC_KEY));

	return isValidRequest ? body : null;
}

export default {
	async fetch(
		request: WorkerRequest,
		env: Env,
		ctx: ExecutionContext,
	): Promise<Response> {
		const url = new URL(request.url);

		// The website's API.
		const api = await handleApi(
			request as unknown as Request,
			env,
			url.pathname,
		);
		if (api) return api;

		// Everything except the two Discord endpoints is the website (`public/`).
		if (url.pathname !== "/interactions" && url.pathname !== "/events")
			return (await env.ASSETS.fetch(request)) as unknown as Response;

		// `/interactions` is the Interactions Endpoint URL.
		// `/events` is the Webhook Events URL.
		if (request.method !== "POST")
			return new Response("Method not allowed", { status: 405 });
		if (!request.headers.get("content-type")?.includes("application/json"))
			return new Response("Bad request content type.", { status: 400 });

		const body = await verifyDiscordRequest(request, env);
		if (body === null) {
			return new Response("Bad request signature.", { status: 401 });
		}

		if (url.pathname === "/events")
			return receiveWebhookEvent(body, env, (promise) =>
				ctx.waitUntil(promise),
			);

		const interaction = JSON.parse(body) as APIInteraction;

		if (interaction.type === InteractionType.Ping) {
			return new Response(
				JSON.stringify({ type: InteractionResponseType.Pong }),
				{
					headers: { "Content-Type": "application/json" },
				},
			);
		}

		try {
			if (interaction.type === InteractionType.ApplicationCommand) {
				const context = {
					env,
					waitUntil: (promise: Promise<unknown>) => ctx.waitUntil(promise),
				};
				switch (interaction.data.name) {
					case "fun": {
						const { execute } = await import("./commands/fun");
						return await execute(interaction, context);
					}
					case "utility": {
						const { execute } = await import("./commands/utility");
						return await execute(interaction, context);
					}
					case "games": {
						const { execute } = await import("./commands/games");
						return await execute(interaction, context);
					}
					default:
						return Response.json({ error: "Unknown command" }, { status: 400 });
				}
			}

			// Game buttons. Custom ids look like `g:<game id>:<action>`.
			if (interaction.type === InteractionType.MessageComponent) {
				if (interaction.data.custom_id.startsWith("g:")) {
					const { clickGame } = await import("./games/start");
					return await clickGame(interaction, {
						env,
						waitUntil: (promise) => ctx.waitUntil(promise),
					});
				}
			}
		} catch (error) {
			console.error("Interaction failed:", error);
			return Response.json({
				type: InteractionResponseType.ChannelMessageWithSource,
				data: { content: "Something went wrong!", flags: 64 },
			});
		}

		console.warn("Unhandled interaction type:", interaction.type);
		return Response.json({ error: "Unhandled interaction" }, { status: 400 });
	},
};
