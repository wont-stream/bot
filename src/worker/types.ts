import type {
	DurableObjectNamespace,
	Fetcher,
	R2Bucket,
} from "@cloudflare/workers-types";

export interface Env {
	DISCORD_PUBLIC_KEY: string;
	/** Bot token. REQUIRED for REST calls (botinfo, serverinfo, userinfo, apply-style, riot-nickname). Set as a secret. */
	DISCORD_TOKEN: string;
	/** HMAC key for Riot login nonces. REQUIRED for `/utility riot-nickname`. Set as a secret. */
	NONCE_SECRET: string;
	/** One Durable Object per game. REQUIRED for `/games`. */
	GAMES: DurableObjectNamespace;
	/** The website in `public/`. REQUIRED for the website. */
	ASSETS: Fetcher;
	/** R2 bucket holding the `.opus` files. REQUIRED for `/fun song`. */
	AUDIO: R2Bucket;
}

export interface CommandContext {
	env: Env;
	/** Keeps work alive after the response is sent. Used by deferred replies. */
	waitUntil: (promise: Promise<unknown>) => void;
}
