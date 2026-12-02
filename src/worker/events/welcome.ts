import { EmbedBuilder } from "@discordjs/builders";
import type { MessageBody } from "../utility/respond";

/** Sent once to a user who installs the bot to their account. */
export const welcomeMessage = (): MessageBody => ({
	embeds: [
		new EmbedBuilder()
			.setTitle("Thanks for adding me!")
			.setColor(0x5865f2)
			.setDescription(
				[
					"I am on your account now. My commands work in servers, DMs, and group chats.",
					"",
					"**Try these**",
					"`/fun coinflip` flip a coin",
					"`/games tictactoe` play against a friend",
					"`/utility userinfo` look up a user",
					"",
					"Type `/` and pick my icon to see everything I can do.",
				].join("\n"),
			)
			.toJSON(),
	],
});
