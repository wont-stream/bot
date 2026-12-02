// Registers the Webhook Events URL and the events to receive.
// Deploy the Worker FIRST. Discord sends a PING to the URL when you save it.
//
// Usage: bun run register-webhooks https://<your-worker>/events
const API = "https://discord.com/api/v10";
const EVENTS = ["APPLICATION_AUTHORIZED"];

const url = process.argv[2];
const token = process.env.DISCORD_TOKEN;

if (!url || !token) {
	console.error(
		"Usage: DISCORD_TOKEN=... bun run register-webhooks https://<your-worker>/events",
	);
	process.exit(1);
}

const res = await fetch(`${API}/applications/@me`, {
	method: "PATCH",
	headers: {
		Authorization: `Bot ${token}`,
		"Content-Type": "application/json",
	},
	body: JSON.stringify({
		event_webhooks_url: url,
		event_webhooks_status: 2, // enabled
		event_webhooks_types: EVENTS,
	}),
});

if (!res.ok) {
	console.error(`Failed: ${res.status} ${await res.text()}`);
	process.exit(1);
}

const app = (await res.json()) as {
	event_webhooks_url?: string | null;
	event_webhooks_status?: number;
	event_webhooks_types?: string[];
};
console.log("URL:   ", app.event_webhooks_url);
console.log(
	"Status:",
	app.event_webhooks_status === 2 ? "enabled" : app.event_webhooks_status,
);
console.log("Events:", app.event_webhooks_types?.join(", "));
