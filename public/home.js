import { initPlayground } from "./playground.js";
import { copy, loadCommands, stats } from "./site.js";

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (id) => document.getElementById(id);

const el = (tag, attrs = {}, ...kids) => {
	const node = document.createElement(tag);
	for (const [key, value] of Object.entries(attrs)) {
		if (value === false || value == null) continue;
		if (key === "class") node.className = value;
		else if (key === "text") node.textContent = value;
		else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
		else node.setAttribute(key, value === true ? "" : value);
	}
	node.append(...kids.flat().filter((kid) => kid != null));
	return node;
};

// ---------- presence (live numbers) ----------

const plural = (n, word) => `${word}${n === 1 ? "" : "s"}`;

function countUp(node, to, format) {
	if (reduceMotion || to === 0) {
		node.textContent = format(to);
		return;
	}
	const start = performance.now();
	const duration = 900;
	const tick = (now) => {
		const t = Math.min(1, (now - start) / duration);
		const eased = 1 - (1 - t) ** 3;
		node.textContent = format(to * eased);
		if (t < 1) requestAnimationFrame(tick);
	};
	requestAnimationFrame(tick);
}

function renderPresence(s) {
	const list = $("presence");
	const rows = [
		[
			"",
			s.guilds,
			plural(s.guilds, "server"),
			(n) => Math.round(n).toLocaleString(),
		],
		[
			"",
			s.userInstalls,
			plural(s.userInstalls, "user install"),
			(n) => Math.round(n).toLocaleString(),
		],
		[
			"",
			s.commands,
			plural(s.commands, "command"),
			(n) => Math.round(n).toLocaleString(),
		],
	];
	if (s.uptime)
		rows.push([
			"dot-green",
			Number(s.uptime),
			"uptime",
			(n) => `${n.toFixed(2).replace(/\.?0+$/, "")}%`,
		]);

	list.replaceChildren(
		...rows.map(([dot, value, label, format]) => {
			const number = el("b", { text: format(value) });
			countUp(number, value, format);
			return el(
				"li",
				{},
				el("i", { class: `dot ${dot}` }),
				number,
				` ${label}`,
			);
		}),
	);
}

stats.then((s) => s && renderPresence(s));

// ---------- command browser ----------

const state = { list: [], group: "", query: "" };

function renderCommands(avatar) {
	const query = state.query.trim().toLowerCase();
	const shown = state.list.filter(
		(c) =>
			(!state.group || c.group === state.group) &&
			(!query ||
				c.name.includes(query) ||
				c.description.toLowerCase().includes(query)),
	);

	$("count").textContent = `${shown.length} ${plural(shown.length, "command")}`;

	if (!shown.length) {
		$("cmds").replaceChildren(
			el(
				"li",
				{ class: "empty" },
				`No command matches “${state.query.trim()}”.`,
				el("br"),
				el("button", {
					class: "btn btn-secondary",
					type: "button",
					text: "Clear search",
					onclick: () => {
						state.query = "";
						state.group = "";
						$("search").value = "";
						syncTabs();
						renderCommands(avatar);
					},
				}),
			),
		);
		return;
	}

	$("cmds").replaceChildren(
		...shown.map((c) => {
			const text = `/${c.name}`;
			return el(
				"li",
				{},
				el(
					"button",
					{
						class: "cmd",
						type: "button",
						onclick: () => copy(text),
						"aria-label": `Copy ${text}. ${c.description}`,
					},
					el("img", {
						src: avatar,
						alt: "",
						width: 32,
						height: 32,
						loading: "lazy",
					}),
					el(
						"span",
						{ class: "cmd-name" },
						text,
						...c.options.map((o) =>
							el("span", {
								class: `cmd-opt${o.required ? " req" : ""}`,
								title: `${o.description}${o.required ? " (required)" : " (optional)"}`,
								text: o.name,
							}),
						),
					),
					el("span", { class: "cmd-copy", text: "Copy" }),
					el("span", { class: "cmd-desc", text: c.description }),
				),
			);
		}),
	);
}

function syncTabs() {
	for (const tab of document.querySelectorAll(".tab"))
		tab.setAttribute("aria-pressed", String(tab.dataset.group === state.group));
}

async function initCommands() {
	const [list, s] = await Promise.all([loadCommands(), stats]);
	const avatar = s?.avatar ?? "https://ipv4.army/pfp.png";

	if (!list) {
		$("count").textContent = "";
		$("cmds").replaceChildren(
			el(
				"li",
				{ class: "empty" },
				"The command list could not load.",
				el("br"),
				el("button", {
					class: "btn btn-secondary",
					type: "button",
					text: "Reload the page",
					onclick: () => location.reload(),
				}),
			),
		);
		return null;
	}

	state.list = list;
	renderCommands(avatar);

	$("search").addEventListener("input", (event) => {
		state.query = event.target.value;
		renderCommands(avatar);
	});

	for (const tab of document.querySelectorAll(".tab")) {
		tab.addEventListener("click", () => {
			state.group = tab.dataset.group;
			syncTabs();
			renderCommands(avatar);
		});
	}

	return list;
}

// ---------- games gallery ----------

// Each game gets a small picture of itself. A cell is { text, cls, style }.
const cell = (text, cls, style) => ({ text, cls, style });
const rows = (...lines) => [...lines.join("")];

const TILE = {
	2: "#eee4da",
	4: "#ede0c8",
	8: "#f2b179",
	16: "#f59563",
	64: "#f65e3b",
	128: "#edcf72",
};
const tile = (v) =>
	v
		? cell(
				String(v),
				"",
				`background:${TILE[v]};${v >= 8 ? "color:#f9f6f2" : ""}`,
			)
		: cell();

const GAMES = [
	{
		name: "2048",
		command: "/games 2048",
		text: "Slide and merge tiles until you reach 2048.",
		players: "1 player",
		art: () =>
			grid(
				"art-2048",
				[2, 4, 0, 0, 0, 8, 2, 0, 2, 16, 4, 2, 64, 0, 128, 2].map(tile),
			),
	},
	{
		name: "Connect 4",
		command: "/games connectfour",
		text: "Drop discs and line up four before your opponent does.",
		players: "2 players",
		art: () =>
			grid(
				"art-c4",
				rows(
					".......",
					".......",
					"...R...",
					"..RY...",
					".RYYR..",
					"RYYRRY.",
				).map((v) => cell("", v === "R" ? "r" : v === "Y" ? "y" : "")),
			),
	},
	{
		name: "Flood",
		command: "/games flood",
		text: "Turn the whole board into one color in 25 turns or fewer.",
		players: "1 player",
		art: () =>
			grid(
				"art-flood",
				rows("aabbcd", "aabccd", "dabbcd", "dabcee", "ebbcce", "eeaacc").map(
					(v) => cell("", v),
				),
			),
	},
	{
		name: "Memory Matcher",
		command: "/games memorymatcher",
		text: "Flip tiles to find every pair. The joker matches anything.",
		players: "1 player",
		art: () =>
			grid("art-sq", [
				cell("🍉", "s"),
				cell(),
				cell("🍓", "p"),
				cell(),
				cell(),
				cell(),
				cell("🃏", "p"),
				cell(),
				cell(),
				cell("🍓", "s"),
				cell("🥝", "s"),
				cell(),
				cell(),
				cell("🥝", "s"),
				cell(),
				cell(),
				cell("🍍"),
				cell(),
				cell(),
				cell("🍍"),
				cell("🍉", "s"),
				cell(),
				cell(),
				cell(),
				cell(),
			]),
	},
	{
		name: "Minesweeper",
		command: "/games minesweeper",
		text: "Reveal every safe tile on a 5×5 board. Five mines hide in it.",
		players: "1 player",
		art: () =>
			grid(
				"art-sq",
				rows("11-pp", "p1-1p", "p111p", "ppppp", "ppppp").map((v) =>
					v === "p" ? cell("", "p") : v === "-" ? cell() : cell(v),
				),
			),
	},
	{
		name: "Rock Paper Scissors",
		command: "/games rockpaperscissors",
		text: "Pick in secret. Both choices show once you have both chosen.",
		players: "2 players",
		art: () =>
			el(
				"div",
				{ class: "art-rps", "aria-hidden": "true" },
				...["🌑", "📰", "✂️"].map((e) => el("i", { text: e })),
			),
	},
	{
		name: "Tic Tac Toe",
		command: "/games tictactoe",
		text: "The classic. Three in a row wins.",
		players: "2 players",
		art: () =>
			grid(
				"art-sq",
				["❌", "🔵", "❌", "", "❌", "🔵", "🔵", "", "❌"].map((v) => cell(v)),
			),
	},
];

function grid(cls, cells) {
	const columns =
		Math.round(Math.sqrt(cells.length)) === Math.sqrt(cells.length)
			? Math.sqrt(cells.length)
			: cells.length === 42
				? 7
				: 6;
	return el(
		"div",
		{
			class: `grid ${cls}`,
			"aria-hidden": "true",
			style: `grid-template-columns:repeat(${columns},max-content)`,
		},
		...cells.map(({ text, cls: cellClass, style }) =>
			el("i", { class: cellClass, style, text }),
		),
	);
}

function initGames() {
	$("games-grid").replaceChildren(
		...GAMES.map((g) =>
			el(
				"article",
				{ class: "game" },
				el("div", { class: "game-art" }, g.art()),
				el(
					"div",
					{ class: "game-body" },
					el("h3", { text: g.name }),
					el("p", { text: g.text }),
					el(
						"div",
						{ class: "game-foot" },
						el("span", { text: g.players }),
						el("button", {
							type: "button",
							text: g.command,
							title: "Copy command",
							"aria-label": `Copy ${g.command}`,
							onclick: () => copy(g.command),
						}),
					),
				),
			),
		),
	);
}

// ---------- start ----------

initGames();
initCommands().then((list) => {
	if (list) initPlayground(list, stats);
});
