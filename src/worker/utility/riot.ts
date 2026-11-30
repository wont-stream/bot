// Worker version of src/util/riotSignOn.
// A worker has no memory between requests, so the nonce is signed (HMAC) instead of cached.
// It carries its own expiry and is bound to the Discord user who asked for it.

const RIOT_CLIENT_ID = "riot-client"; // Official client ID games use; for production apps register your own
const REDIRECT_URI = "http://localhost/redirect";
const scope = "openid account";

export const NONCE_TTL_SECONDS = 120;
const NONCE_GRACE_SECONDS = 5; // grace period for latency or anything else

const encoder = new TextEncoder();

const sign = async (secret: string, data: string) => {
	const key = await crypto.subtle.importKey(
		"raw",
		encoder.encode(secret),
		{ name: "HMAC", hash: "SHA-256" },
		false,
		["sign"],
	);
	const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
	return Array.from(new Uint8Array(signature), (byte) =>
		byte.toString(16).padStart(2, "0"),
	)
		.join("")
		.slice(0, 32);
};

const safeEqual = (a: string, b: string) => {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
};

export const getAuth = async (secret: string, userId: string) => {
	const expires =
		Math.floor(Date.now() / 1000) + NONCE_TTL_SECONDS + NONCE_GRACE_SECONDS;
	const nonce = `${expires}.${await sign(secret, `${userId}.${expires}`)}`;
	const params = new URLSearchParams({
		client_id: RIOT_CLIENT_ID,
		redirect_uri: REDIRECT_URI,
		response_type: "code",
		scope,
		nonce,
	});
	return {
		url: `https://auth.riotgames.com/authorize?${params.toString()}`,
		nonce,
	};
};

export const getToken = async (code: string) => {
	const res = await fetch("https://auth.riotgames.com/token", {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: new URLSearchParams({
			client_id: RIOT_CLIENT_ID,
			grant_type: "authorization_code",
			code,
			redirect_uri: REDIRECT_URI,
		}).toString(),
	});
	if (!res.ok) throw new Error(`Token exchange failed: ${res.status}`);
	return res.json() as Promise<{ id_token: string }>;
};

function decodeIdToken(idToken: string): {
	nonce: string;
	acct?: { game_name: string; tag_line: string };
	[key: string]: unknown;
} {
	const payload = idToken.split(".")[1];
	if (!payload) throw new Error("Incorrect payload");
	const bytes = Uint8Array.from(
		atob(payload.replaceAll("-", "+").replaceAll("_", "/")),
		(char) => char.charCodeAt(0),
	);
	return JSON.parse(new TextDecoder().decode(bytes));
}

export class NoPendingLoginError extends Error {}

export const verifyNonce = async (
	idToken: string,
	secret: string,
	userId: string,
) => {
	const { nonce } = decodeIdToken(idToken);
	const [expires, signature] = String(nonce).split(".");

	if (
		!expires ||
		!signature ||
		Number(expires) < Math.floor(Date.now() / 1000) ||
		!safeEqual(signature, await sign(secret, `${userId}.${expires}`))
	) {
		throw new NoPendingLoginError(
			"No pending login found.\nRun this command again without the link option first.",
		);
	}
};

export const getUsername = (idToken: string): string => {
	const claims = decodeIdToken(idToken);
	if (!claims.acct) throw new Error("No account info in id_token.");
	return `${claims.acct.game_name}#${claims.acct.tag_line}`;
};
