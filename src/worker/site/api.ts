import { PermissionFlagsBits } from "discord-api-types/v10";
import { buildGroup } from "../commands/definitions";
import { groups } from "../commands/registry";
import type { Env } from "../types";
import { botFetch } from "../utility/discord";

// ---- /api/stats ----

export interface Stats {
	name: string;
	description: string;
	avatar: string;
	/** Servers the bot is in. Approximate. */
	guilds: number;
	/** Users who added the bot to their account. Approximate. */
	userInstalls: number;
	/** Subcommands, for example `/fun roll`. */
	commands: number;
	/** Percent, or null when the status page is unreachable. */
	uptime: string | null;
	inviteUrl: string;
	userInstallUrl: string;
}

interface ApplicationInfo {
	id: string;
	name: string;
	icon: string | null;
	description: string;
	approximate_guild_count?: number;
	approximate_user_install_count?: number;
}

const STATS_TTL_MS = 60_000;
const FETCH_TIMEOUT_MS = 5_000;
const FALLBACK_AVATAR = "https://ipv4.army/pfp.png";

const PERMISSIONS =
	PermissionFlagsBits.SendMessages |
	PermissionFlagsBits.SendVoiceMessages |
	PermissionFlagsBits.AttachFiles |
	PermissionFlagsBits.ManageNicknames;

const installUrl = (clientId: string, kind: "guild" | "user") =>
	`https://discord.com/oauth2/authorize?${new URLSearchParams(
		kind === "guild"
			? {
					client_id: clientId,
					scope: "bot applications.commands",
					permissions: PERMISSIONS.toString(),
					integration_type: "0",
				}
			: {
					client_id: clientId,
					scope: "applications.commands",
					integration_type: "1",
				},
	)}`;

const fetchUptime = async (): Promise<string | null> => {
	try {
		const response = await fetch("https://status.ipv4.army/sections", {
			signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
		});
		if (!response.ok) return null;

		const section = (await response.text()).split("Discord Bot")[1] ?? "";
		return section.match(/(\d+(?:\.\d+)?)%/)?.[1] ?? null;
	} catch {
		return null;
	}
};

const buildStats = async (env: Env): Promise<Stats> => {
	const [res, uptime] = await Promise.all([
		botFetch(env, "/applications/@me"),
		fetchUptime(),
	]);
	if (!res.ok) throw new Error(`Discord returned ${res.status}`);

	const app = (await res.json()) as ApplicationInfo;

	return {
		name: app.name,
		description: app.description,
		avatar: app.icon
			? `https://cdn.discordapp.com/app-icons/${app.id}/${app.icon}.png?size=256`
			: FALLBACK_AVATAR,
		guilds: app.approximate_guild_count ?? 0,
		userInstalls: app.approximate_user_install_count ?? 0,
		commands: groups.reduce((n, g) => n + Object.keys(g.subcommands).length, 0),
		uptime,
		inviteUrl: installUrl(app.id, "guild"),
		userInstallUrl: installUrl(app.id, "user"),
	};
};

let cachedStats: { value: Stats; expires: number } | null = null;
let pendingStats: Promise<Stats> | null = null;

/** Cached per isolate. Many visitors share one Discord request per minute. */
const getStats = async (env: Env): Promise<Stats> => {
	if (cachedStats && cachedStats.expires > Date.now()) return cachedStats.value;

	pendingStats ??= buildStats(env)
		.then((value) => {
			cachedStats = { value, expires: Date.now() + STATS_TTL_MS };
			return value;
		})
		.finally(() => {
			pendingStats = null;
		});

	try {
		return await pendingStats;
	} catch (error) {
		// Prefer old numbers over an error page.
		if (cachedStats) return cachedStats.value;
		throw error;
	}
};

// ---- /api/commands ----

export interface CommandInfo {
	/** `fun roll` */
	name: string;
	group: string;
	description: string;
	options: {
		name: string;
		description: string;
		required: boolean;
		/** Discord option type. 3 = text, 6 = user, 4 = integer. */
		type: number;
	}[];
}

let cachedCommands: CommandInfo[] | null = null;

const getCommands = async (): Promise<CommandInfo[]> => {
	if (cachedCommands) return cachedCommands;

	const list: CommandInfo[] = [];
	for (const group of groups) {
		const json = (await buildGroup(group)).toJSON();
		for (const sub of json.options ?? []) {
			const s = sub as {
				name: string;
				description: string;
				options?: CommandInfo["options"];
			};
			list.push({
				name: `${group.name} ${s.name}`,
				group: group.name,
				description: s.description,
				options: (s.options ?? []).map((o) => ({
					name: o.name,
					description: o.description,
					required: Boolean(o.required),
					type: o.type,
				})),
			});
		}
	}

	cachedCommands = list;
	return list;
};

// ---- router ----

/** Returns null when the path is not an API route. */
export const handleApi = async (
	request: Request,
	env: Env,
	path: string,
): Promise<Response | null> => {
	if (!path.startsWith("/api/")) return null;
	if (request.method !== "GET" && request.method !== "HEAD")
		return new Response("Method not allowed", { status: 405 });

	try {
		if (path === "/api/ok") return new Response(null, { status: 200 });

		if (path === "/api/stats")
			return Response.json(await getStats(env), {
				headers: { "Cache-Control": "public, max-age=30" },
			});

		if (path === "/api/commands")
			return Response.json(await getCommands(), {
				headers: { "Cache-Control": "public, max-age=300" },
			});
	} catch (error) {
		console.error("API request failed:", path, error);
		return Response.json({ error: "Unavailable" }, { status: 503 });
	}

	return Response.json({ error: "Not found" }, { status: 404 });
};
