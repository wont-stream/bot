import type { APIUser } from "discord-api-types/v10";
import type { Env } from "../types";

const API = "https://discord.com/api/v10";
const CDN = "https://cdn.discordapp.com";
const DISCORD_EPOCH = 1420070400000n;

export const botFetch = (
	env: Env,
	path: string,
	init: RequestInit & { reason?: string } = {},
) => {
	const { reason, ...rest } = init;
	const headers = new Headers(rest.headers);
	headers.set("Authorization", `Bot ${env.DISCORD_TOKEN}`);
	if (rest.body) headers.set("Content-Type", "application/json");
	if (reason) headers.set("X-Audit-Log-Reason", reason);
	return fetch(`${API}${path}`, { ...rest, headers });
};

export const snowflakeToMs = (id: string) =>
	Number((BigInt(id) >> 22n) + DISCORD_EPOCH);

export const snowflakeToUnix = (id: string) =>
	Math.floor(snowflakeToMs(id) / 1000);

export const userMention = (id: string) => `<@${id}>`;

type TimestampStyle = "t" | "T" | "d" | "D" | "f" | "F" | "R";

export const timestamp = (unixSeconds: number, style: TimestampStyle) =>
	`<t:${unixSeconds}:${style}>`;

export const isoToUnix = (iso: string) => Math.floor(Date.parse(iso) / 1000);

type ImageExtension = "png" | "jpg" | "webp" | "gif";

const hashUrl = (
	path: string,
	hash: string,
	size: number,
	extension?: ImageExtension,
) => {
	const ext = extension ?? (hash.startsWith("a_") ? "gif" : "webp");
	return `${CDN}/${path}/${hash}.${ext}?size=${size}`;
};

export const avatarUrl = (
	user: Pick<APIUser, "id" | "avatar" | "discriminator">,
	{
		extension,
		size = 1024,
	}: { extension?: ImageExtension; size?: number } = {},
) =>
	user.avatar
		? hashUrl(`avatars/${user.id}`, user.avatar, size, extension)
		: defaultAvatarUrl(user);

// Same as the user's avatar, but null when the user has no custom avatar.
export const customAvatarUrl = (
	user: Pick<APIUser, "id" | "avatar" | "discriminator">,
	size = 1024,
) => (user.avatar ? avatarUrl(user, { size }) : null);

export const defaultAvatarUrl = (
	user: Pick<APIUser, "id" | "discriminator">,
) => {
	const index =
		user.discriminator === "0"
			? Number((BigInt(user.id) >> 22n) % 6n)
			: Number(user.discriminator) % 5;
	return `${CDN}/embed/avatars/${index}.png`;
};

export const bannerUrl = (user: Pick<APIUser, "id" | "banner">, size = 1024) =>
	user.banner ? hashUrl(`banners/${user.id}`, user.banner, size) : null;

export const guildIconUrl = (
	guild: { id: string; icon?: string | null },
	size = 512,
) => (guild.icon ? hashUrl(`icons/${guild.id}`, guild.icon, size) : null);
