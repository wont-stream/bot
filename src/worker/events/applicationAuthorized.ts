import {
	type APIWebhookEventApplicationAuthorizedData,
	ApplicationIntegrationType,
	OAuth2Scopes,
} from "discord-api-types/v10";
import type { Env } from "../types";
import { sendDirectMessage } from "../utility/dm";
import { applyStyle } from "../utility/style";
import { welcomeMessage } from "./welcome";

// Right after the bot joins, Discord can need a moment to create the member.
const STYLE_RETRIES = 3;

/**
 * - Added to a server (with the `bot` scope): apply the name style.
 * - Added to a user account: send a welcome DM.
 * - Anything else (for example an OAuth2 login with no install): do nothing.
 */
export const handleApplicationAuthorized = async (
	env: Env,
	data: APIWebhookEventApplicationAuthorizedData,
) => {
	if (
		data.integration_type === ApplicationIntegrationType.GuildInstall &&
		data.guild &&
		data.scopes.includes(OAuth2Scopes.Bot)
	) {
		const result = await applyStyle(env, data.guild.id, {
			retries: STYLE_RETRIES,
		});

		if (result.ok) console.log("Applied name style in guild", data.guild.id);
		else
			console.error(
				"Name style failed in guild",
				data.guild.id,
				result.status,
				result.error,
			);
		return;
	}

	if (data.integration_type === ApplicationIntegrationType.UserInstall) {
		const result = await sendDirectMessage(env, data.user.id, welcomeMessage());

		if (result.ok) console.log("Sent welcome DM to user", data.user.id);
		// Common and harmless: the user turned off DMs. Discord code 50007.
		else
			console.warn(
				"Welcome DM not sent to user",
				data.user.id,
				result.status,
				result.error,
			);
	}
};
