import worker from "./";
import { createLocalGames } from "./dev/local-games";
import type { Env } from "./types";

const env: Env = {
	DISCORD_PUBLIC_KEY:
		"ffd172075f43b59964cdb27b705d36b3334b6a966ff63392f154d68622d62961",
	DISCORD_TOKEN: process.env.DISCORD_TOKEN ?? "",
	NONCE_SECRET: process.env.NONCE_SECRET ?? "dev-only-nonce-secret",
	// Local stand-in for the R2 bucket. Reads from ./audio.
	AUDIO: {
		get: async (key: string) => {
			const file = Bun.file(`./audio/${key}`);
			return (await file.exists())
				? { arrayBuffer: () => file.arrayBuffer() }
				: null;
		},
	} as unknown as Env["AUDIO"],
	// Local stand-in for the website files. Same clean URLs as Workers (`/terms` serves terms.html).
	ASSETS: {
		fetch: async (req: Request) => {
			const path = new URL(req.url).pathname.slice(1);
			const candidates =
				path === ""
					? ["index.html"]
					: [path, `${path}.html`, `${path}/index.html`];
			for (const candidate of candidates) {
				const file = Bun.file(`./public/${candidate}`);
				if (await file.exists()) return new Response(file);
			}
			return new Response(Bun.file("./public/404.html"), { status: 404 });
		},
	} as unknown as Env["ASSETS"],
	// Local stand-in for the game Durable Objects. State is lost on restart.
	GAMES: createLocalGames(() => env),
};

Bun.serve({
	fetch: async (req) => {
		return await worker.fetch(
			req as unknown as Parameters<typeof worker.fetch>[0],
			env,
			{
				waitUntil: (promise) => promise,
				passThroughOnException: () => {},
				exports: {},
				props: {},
				mapVirtualHost: () => "",
				tracing: {
					enterSpan: <T>() => ({ end: () => {} }) as T,
					startActiveSpan: <T>() => ({ end: () => {} }) as T,
					startSpan: <T>() => ({ end: () => {} }) as T,
					getActiveSpan: <T>() => ({}) as T,
					withActiveSpan: <T>() => ({}) as T,
					Span: class {
						end() {}
						// biome-ignore lint/suspicious/noExplicitAny: im not making a full shim omg
					} as any,
				},
				abort: () => {},
			},
		);
	},
});
