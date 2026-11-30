import type { R2Bucket } from "@cloudflare/workers-types";

export interface Env {
	NONCE_SECRET: string;
	DISCORD_PUBLIC_KEY: string;
	/** Bot token. REQUIRED for REST calls (botinfo, serverinfo, userinfo, apply-style, riot-nickname). Set as a secret. */
	DISCORD_TOKEN: string;
	/** R2 bucket holding the `.opus` files. REQUIRED for `/fun song`. */
	AUDIO: R2Bucket;
}

export interface CommandContext {
	env: Env;
	/** Keeps work alive after the response is sent. Used by deferred replies. */
	waitUntil: (promise: Promise<unknown>) => void;
}
