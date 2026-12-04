// Shared by every page: theme switcher, bot identity, install links, copy helper.

const THEMES = ["dark", "light", "onyx"];
const NAMES = { dark: "Dark", light: "Light", onyx: "Onyx" };
const root = document.documentElement;
const themeButton = document.getElementById("theme");

function describeTheme() {
	if (!themeButton) return;
	const current = root.dataset.theme ?? "dark";
	const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
	themeButton.setAttribute(
		"aria-label",
		`Theme: ${NAMES[current]}. Switch to ${NAMES[next]}.`,
	);
	themeButton.title = `Theme: ${NAMES[current]}`;
}

themeButton?.addEventListener("click", () => {
	const current = root.dataset.theme ?? "dark";
	const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
	root.dataset.theme = next;
	try {
		localStorage.setItem("theme", next);
	} catch {}
	describeTheme();
});
describeTheme();

// ---- data ----

export const getJSON = async (path) => {
	const res = await fetch(path);
	if (!res.ok) throw new Error(`${path} returned ${res.status}`);
	return res.json();
};

/** Bot name, avatar, counts, and install links. Resolves to null if the API is down. */
export const stats = getJSON("/api/stats").catch(() => null);

let commandsPromise;
/** Every command with its options. Resolves to null if the API is down. */
export const loadCommands = () => {
	commandsPromise ??= getJSON("/api/commands").catch(() => null);
	return commandsPromise;
};

// ---- toast and copy ----

let toastTimer;
export const toast = (message) => {
	const node = document.getElementById("toast");
	if (!node) return;
	node.textContent = message;
	node.classList.add("show");
	clearTimeout(toastTimer);
	toastTimer = setTimeout(() => node.classList.remove("show"), 1800);
};

export const copy = async (text) => {
	try {
		await navigator.clipboard.writeText(text);
	} catch {
		const area = document.createElement("textarea");
		area.value = text;
		area.style.position = "fixed";
		area.style.opacity = "0";
		document.body.append(area);
		area.select();
		document.execCommand("copy");
		area.remove();
	}
	toast(`Copied ${text}`);
};

// ---- apply bot identity and install links ----

for (const link of document.querySelectorAll(
	'[data-install][aria-disabled="true"]',
)) {
	link.addEventListener("click", (event) => event.preventDefault());
}

stats.then((s) => {
	const note = document.getElementById("cta-note");

	if (!s) {
		if (note) note.hidden = false;
		return;
	}

	for (const node of document.querySelectorAll("[data-bot-name]"))
		node.textContent = s.name;
	for (const node of document.querySelectorAll("[data-bot-avatar]"))
		node.src = s.avatar;

	for (const link of document.querySelectorAll("[data-install]")) {
		link.href =
			link.dataset.install === "user" ? s.userInstallUrl : s.inviteUrl;
		link.removeAttribute("aria-disabled");
		link.hidden = false;
	}
});
