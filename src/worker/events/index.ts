import {
	type APIWebhookEvent,
	ApplicationWebhookEventType,
	ApplicationWebhookType,
} from "discord-api-types/v10";
import type { Env } from "../types";
import { handleApplicationAuthorized } from "./applicationAuthorized";

const handleEvent = async (env: Env, payload: APIWebhookEvent) => {
	if (payload.type !== ApplicationWebhookType.Event) return;

	switch (payload.event.type) {
		case ApplicationWebhookEventType.ApplicationAuthorized:
			await handleApplicationAuthorized(env, payload.event.data);
			return;
		default:
			// Subscribed events without a handler are ignored.
			return;
	}
};

/**
 * Handles a webhook event request that already passed signature checks.
 * Discord needs an empty 204 within 3 seconds, so the work runs after the reply.
 */
export const receiveWebhookEvent = (
	body: string,
	env: Env,
	waitUntil: (promise: Promise<unknown>) => void,
): Response => {
	let payload: APIWebhookEvent;
	try {
		payload = JSON.parse(body);
	} catch {
		return new Response("Bad request", { status: 400 });
	}

	// PING checks the URL. Nothing to do. Reply 204.
	if (payload.type === ApplicationWebhookType.Event) {
		waitUntil(
			handleEvent(env, payload).catch((error) =>
				console.error("Webhook event failed:", error),
			),
		);
	}

	return new Response(null, { status: 204 });
};
