// A practice Discord channel. It lists the bot's real commands (from /api/commands)
// and runs a few of them in your browser. Nothing is sent to Discord or to the bot.

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (id) => document.getElementById(id);
const ZWSP = "\u200b";
const FALLBACK_AVATAR = "https://ipv4.army/pfp.png";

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

// ---------- Discord-style text ----------
// Supports **bold**, `code`, -# small text, and {{m:Name}} mentions.

const TOKEN = /(\*\*(?:[^*]|\{\{[^}]*\}\})+\*\*|`[^`]+`|\{\{m:[^}]+\}\})/g;

function inline(text, into) {
	for (const part of text.split(TOKEN)) {
		if (!part) continue;
		if (part.startsWith("**")) {
			const strong = el("strong");
			inline(part.slice(2, -2), strong);
			into.append(strong);
		} else if (part.startsWith("`"))
			into.append(el("code", { text: part.slice(1, -1) }));
		else if (part.startsWith("{{m:"))
			into.append(
				el("span", { class: "mention", text: `@${part.slice(4, -2)}` }),
			);
		else into.append(part);
	}
}

function md(text) {
	const out = document.createDocumentFragment();
	const lines = text.split("\n");
	lines.forEach((line, i) => {
		const small = line.match(/^-# (.*)$/);
		const holder = small
			? el("small", { class: "subtext" })
			: document.createElement("span");
		inline(small ? small[1] : line, holder);
		out.append(holder);
		if (!small && i < lines.length - 1)
			out.append(document.createElement("br"));
	});
	return out;
}

// ---------- rendering a message ----------
// A message spec is { content, embed, rows, ephemeral }.
// embed: { color, title, description, fields, footer, author, thumb, node }
// rows: arrays of buttons { label, emoji, style, disabled, href, aria, square, onClick }

const EYE =
	'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>';

function renderEmbed(embed) {
	return el(
		"div",
		{ class: "embed", style: `--c:${embed.color ?? "#1e1f22"}` },
		embed.author && el("div", { class: "embed-author", text: embed.author }),
		embed.thumb &&
			el("img", { class: "embed-thumb", src: embed.thumb, alt: "" }),
		embed.title && el("div", { class: "embed-title", text: embed.title }),
		embed.description && el("div", {}, md(embed.description)),
		embed.node,
		embed.fields?.length &&
			el(
				"div",
				{ class: "embed-fields" },
				...embed.fields.map((f) =>
					el(
						"div",
						{ class: `embed-field${f.inline === false ? " wide" : ""}` },
						el("b", { text: f.name }),
						md(f.value),
					),
				),
			),
		embed.footer && el("div", { class: "embed-footer", text: embed.footer }),
	);
}

function renderButton(b) {
	const text = `${b.emoji ?? ""}${b.emoji && b.label ? " " : ""}${b.label ?? ""}`;
	const classes = `dbtn ${b.style ?? "secondary"}${b.square ? " square" : ""}`;
	if (b.href)
		return el("a", {
			class: classes,
			href: b.href,
			target: "_blank",
			rel: "noopener",
			text: b.label,
		});
	return el("button", {
		class: classes,
		type: "button",
		disabled: b.disabled,
		"aria-label": b.aria,
		onclick: b.onClick,
		text,
	});
}

function renderBody(spec) {
	return [
		spec.content && el("div", { class: "msg-text" }, md(spec.content)),
		spec.embed && renderEmbed(spec.embed),
		spec.rows?.length &&
			el(
				"div",
				{ class: "rows" },
				...spec.rows.map((row) =>
					el("div", { class: "row" }, ...row.map(renderButton)),
				),
			),
		spec.ephemeral &&
			el("div", { class: "ephemeral", html: null }, ...ephemeralNote()),
	];
}

function ephemeralNote() {
	const icon = el("span");
	icon.innerHTML = EYE;
	return [icon.firstChild, "Only you can see this"];
}

// ---------- games and commands that run in the browser ----------

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const hash = (input) => {
	let value = 5381;
	for (const char of input)
		value = ((value << 5) + value + char.charCodeAt(0)) >>> 0;
	return value;
};

const ANSWERS = [
	"It is certain",
	"Without a doubt",
	"Yes definitely",
	"Signs point to yes",
	"Outlook good",
	"Ask again later",
	"Cannot predict now",
	"Concentrate and ask again",
	"Don't count on it",
	"My sources say no",
	"Outlook not so good",
	"Very doubtful",
];

const DICE = /^(\d{1,2})d(\d{1,4})([+-]\d{1,4})?$/i;
const RED = "#800000";

const sims = {
	"fun coinflip": () => ({
		embed: {
			color: "#ffff00",
			description: `🪙 **${Math.random() < 0.5 ? "It's heads" : "It's tails"}**`,
		},
	}),

	"fun roll": ({ dice }) => {
		const input = (dice || "1d6").replace(/\s/g, "").toLowerCase();
		const match = DICE.exec(input);
		const count = Number(match?.[1]);
		const sides = Number(match?.[2]);
		if (!match || count < 1 || count > 20 || sides < 2 || sides > 1000)
			return {
				ephemeral: true,
				embed: {
					color: RED,
					description:
						"-# Invalid dice format.\n-# Use `NdM` with an optional modifier, for example `2d6` or `1d20+3`.\n-# Limits: 1-20 dice, 2-1000 sides.",
				},
			};
		const modifier = Number(match[3] ?? 0);
		const rolls = Array.from(
			{ length: count },
			() => 1 + Math.floor(Math.random() * sides),
		);
		const total = rolls.reduce((a, b) => a + b, 0) + modifier;
		const lines = [`🎲 **${input}**`, "", `**Rolls:** ${rolls.join(", ")}`];
		if (modifier)
			lines.push(`**Modifier:** ${modifier > 0 ? "+" : ""}${modifier}`);
		lines.push(`**Total:** ${total}`);
		return { embed: { color: "#ffffff", description: lines.join("\n") } };
	},

	"fun rate": ({ thing }) => ({
		embed: {
			color: "#ffd700",
			description: `⭐ I rate **${thing}** a **${(hash(thing.trim().toLowerCase()) % 10) + 1}/10**.`,
		},
	}),

	"fun 8ball": ({ question }) => ({
		embed: {
			author: "The results are in 👀",
			description: `🎱 **${question}**\n\n🔮 **${pick(ANSWERS)}**`,
		},
	}),

	"fun choose": ({ options }) => {
		const list = options
			.split(",")
			.map((o) => o.trim())
			.filter(Boolean);
		if (list.length < 2)
			return {
				ephemeral: true,
				embed: {
					color: RED,
					description:
						"-# I need at least 2 options, separated by commas.\n-# Maximum: 25 options.",
				},
			};
		return {
			embed: { color: "#5865f2", description: `🤔 I choose **${pick(list)}**` },
		};
	},

	"fun decision": ({ question }) => {
		const roll = Math.random();
		const answer = roll < 0.01 ? "maybe" : roll < 0.505 ? "yes" : "no";
		const color = { yes: "#57f287", no: "#ed4245", maybe: "#fee75c" }[answer];
		return {
			embed: {
				title: answer.toUpperCase(),
				color,
				description: question ? `**${question}**` : undefined,
			},
		};
	},

	"fun ship": ({ user1, user2 }) => {
		const a = user1.trim();
		const b = (user2 || "you").trim();
		const percent =
			a.toLowerCase() === b.toLowerCase()
				? 100
				: (hash(a.toLowerCase()) + hash(b.toLowerCase())) % 101;
		const filled = Math.round(percent / 10);
		const message =
			percent === 100
				? "Perfect match!"
				: percent >= 80
					? "A great pair."
					: percent >= 60
						? "There is real potential."
						: percent >= 40
							? "It could work with some effort."
							: percent >= 20
								? "Not very likely."
								: "Not a match.";
		return {
			embed: {
				title: "💞 Compatibility",
				color: "#ff69b4",
				description: `{{m:${a}}} + {{m:${b}}}\n\n**${percent}%** \`${"█".repeat(filled)}${"░".repeat(10 - filled)}\`\n\n${message}`,
			},
		};
	},

	"utility ping": () => ({
		ephemeral: true,
		embed: {
			description: `🏓 **Pong!**\n\n**Latency:** ${38 + Math.floor(Math.random() * 60)}ms`,
		},
	}),

	"utility botinfo": (_args, _h, ctx) => ({
		embed: {
			title: ctx.name,
			thumb: ctx.avatar,
			fields: [
				{ name: "Servers", value: String(ctx.stats?.guilds ?? "?") },
				{
					name: "User Installs",
					value: String(ctx.stats?.userInstalls ?? "?"),
				},
				{ name: "Runtime", value: "Cloudflare Workers" },
			],
		},
	}),

	"games tictactoe": (args, h) => ticTacToe(h, args.user || "Demo bot"),
	"games rockpaperscissors": (args, h) =>
		rockPaperScissors(h, args.user || "Demo bot"),
	"games 2048": (_args, h) => game2048(h),
};

// ---- Tic Tac Toe (you are X, the opponent is O and plays by itself) ----

function ticTacToe(h, opponent) {
	const board = Array(9).fill(0);
	const LINES = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];
	const winner = (b) => {
		for (const [x, y, z] of LINES)
			if (b[x] && b[x] === b[y] && b[x] === b[z]) return b[x];
		return 0;
	};
	const best = (b, player) => {
		const w = winner(b);
		if (w) return { score: w === 2 ? 1 : -1 };
		if (!b.includes(0)) return { score: 0 };
		let top = { score: player === 2 ? -2 : 2, move: -1 };
		b.forEach((v, i) => {
			if (v) return;
			b[i] = player;
			const { score } = best(b, player === 2 ? 1 : 2);
			b[i] = 0;
			if (player === 2 ? score > top.score : score < top.score)
				top = { score, move: i };
		});
		return top;
	};

	const view = () => {
		const w = winner(board);
		const done = w || !board.includes(0);
		const description =
			w === 1
				? "❌ | **{{m:You}}** won the TicTacToe Game."
				: w === 2
					? `🔵 | **{{m:${opponent}}}** won the TicTacToe Game.`
					: done
						? "The Game tied! No one won the Game!"
						: "❌ | It's player **You**'s turn.";
		return {
			embed: { color: "#5865f2", description, footer: `You vs ${opponent}` },
			rows: [0, 1, 2].map((r) =>
				[0, 1, 2].map((c) => {
					const i = r * 3 + c;
					return {
						emoji: board[i] === 1 ? "❌" : board[i] === 2 ? "🔵" : undefined,
						label: board[i] ? undefined : ZWSP,
						aria: `Row ${r + 1}, column ${c + 1}, ${board[i] === 1 ? "X" : board[i] === 2 ? "O" : "empty"}`,
						square: true,
						disabled: done || board[i] !== 0,
						onClick: () => {
							board[i] = 1;
							if (!winner(board) && board.includes(0))
								board[best(board, 2).move] = 2;
							h.update(view());
						},
					};
				}),
			),
		};
	};
	return view();
}

// ---- Rock Paper Scissors ----

function rockPaperScissors(h, opponent) {
	const CHOICES = {
		r: ["🌑", "Rock"],
		p: ["📰", "Paper"],
		s: ["✂️", "Scissors"],
	};
	const beats = (a, b) =>
		(a === "s" && b === "p") ||
		(a === "r" && b === "s") ||
		(a === "p" && b === "r");

	const choose = (mine) => {
		const theirs = pick(Object.keys(CHOICES));
		const description =
			mine === theirs
				? "The Game tied! No one won the Game!"
				: beats(mine, theirs)
					? "**{{m:You}}** won the Game! Congratulations!"
					: `**{{m:${opponent}}}** won the Game! Congratulations!`;
		h.update({
			embed: {
				title: "Rock Paper Scissors",
				color: "#5865f2",
				description,
				fields: [
					{ name: "You", value: CHOICES[mine][0] },
					{ name: "VS", value: "⚡" },
					{ name: opponent, value: CHOICES[theirs][0] },
				],
				footer: `You vs ${opponent}`,
			},
			rows: [
				Object.values(CHOICES).map(([emoji, label]) => ({
					emoji,
					label,
					style: "primary",
					disabled: true,
				})),
			],
		});
	};

	return {
		embed: {
			title: "Rock Paper Scissors",
			color: "#5865f2",
			description: "Press a button below to make a choice.",
			footer: `You vs ${opponent}`,
		},
		rows: [
			Object.entries(CHOICES).map(([key, [emoji, label]]) => ({
				emoji,
				label,
				style: "primary",
				onClick: () => choose(key),
			})),
		],
	};
}

// ---- 2048 ----

function game2048(h) {
	const N = 4;
	const board = Array(N * N).fill(0);
	let score = 0;
	let over = false;

	const spawn = () => {
		const empty = board.flatMap((v, i) => (v ? [] : [i]));
		if (empty.length) board[pick(empty)] = Math.random() > 0.8 ? 2 : 1;
	};
	const slide = (line) => {
		const tiles = line.filter(Boolean);
		const out = [];
		for (let i = 0; i < tiles.length; i++) {
			if (tiles[i] === tiles[i + 1]) {
				out.push(tiles[i] + 1);
				score += (tiles[i] + 1) ** 2;
				i++;
			} else out.push(tiles[i]);
		}
		while (out.length < N) out.push(0);
		return out;
	};
	const lineAt = (dir, k) => {
		const idx = Array.from({ length: N }, (_, j) =>
			dir === "left" || dir === "right" ? k * N + j : j * N + k,
		);
		return dir === "right" || dir === "down" ? idx.reverse() : idx;
	};
	const move = (dir) => {
		let moved = false;
		for (let k = 0; k < N; k++) {
			const idx = lineAt(dir, k);
			const before = idx.map((i) => board[i]);
			const after = slide(before);
			for (const [j, i] of idx.entries()) board[i] = after[j];
			if (before.some((v, j) => v !== after[j])) moved = true;
		}
		if (moved) spawn();
		over = !["left", "right", "up", "down"].some((d) => {
			const copy = board.slice();
			const saved = score;
			let can = false;
			for (let k = 0; k < N; k++) {
				const idx = lineAt(d, k);
				const before = idx.map((i) => copy[i]);
				if (slide(before).some((v, j) => v !== before[j])) can = true;
			}
			score = saved;
			return can;
		});
		h.update(view());
	};

	const view = () => {
		const node = el(
			"div",
			{
				class: "board2048",
				role: "img",
				"aria-label": `2048 board. ${board.map((v) => (v ? 2 ** v : "empty")).join(", ")}`,
			},
			...board.map((v) =>
				el("div", {
					class: "t",
					"data-v": v ? 2 ** v : 0,
					text: v ? String(2 ** v) : "",
				}),
			),
		);
		const arrow = (emoji, aria, dir) => ({
			emoji,
			aria,
			square: true,
			disabled: over,
			onClick: () => move(dir),
		});
		const blank = { label: ZWSP, square: true, disabled: true, aria: "Empty" };
		return {
			embed: {
				title: "2048",
				color: "#5865f2",
				node,
				fields: [
					{
						name: over ? "Total Score" : "Current Score",
						value: String(score),
					},
				],
			},
			rows: [
				[blank, arrow("🔼", "Up", "up"), blank],
				[
					arrow("◀️", "Left", "left"),
					arrow("🔽", "Down", "down"),
					arrow("▶️", "Right", "right"),
				],
			],
		};
	};

	spawn();
	spawn();
	return view();
}

// ---------- the channel ----------

export async function initPlayground(commands, statsPromise) {
	const stats = await statsPromise;
	const name = stats?.name ?? "Unstable Release Channel";
	const avatar = stats?.avatar ?? FALLBACK_AVATAR;
	const ctx = { name, avatar, stats };

	const chat = $("chat");
	const input = $("main-input");
	const form = $("compose");
	const picker = $("picker");
	const pill = $("pill");
	const opts = $("opts");
	const hint = $("hint");

	const state = { command: null, results: [], index: 0, hinted: false };
	const time = () =>
		`Today at ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
	const scroll = () =>
		chat.scrollTo({
			top: chat.scrollHeight,
			behavior: reduceMotion ? "auto" : "smooth",
		});

	// -- messages --

	const youMini = () =>
		el("span", {
			class: "mini",
			style: "background:#3ba55c",
			text: "Y",
			"aria-hidden": "true",
		});

	function addCommandLine(commandName) {
		chat.append(
			el(
				"div",
				{ class: "cmd-line" },
				youMini(),
				el("b", { text: "you" }),
				" used ",
				el("span", { class: "slash", text: `/${commandName}` }),
			),
		);
	}

	function addBot() {
		const body = el("div", { class: "msg-body" });
		const node = el(
			"div",
			{ class: "msg" },
			el("img", { class: "msg-avatar", src: avatar, alt: "" }),
			el(
				"div",
				{ class: "msg-head" },
				el("span", { class: "msg-name", text: name }),
				el("span", { class: "app-tag", text: "APP" }),
				el("time", { class: "msg-time", text: time() }),
			),
			body,
		);
		chat.append(node);
		return {
			update(spec) {
				const nearBottom =
					chat.scrollHeight - chat.scrollTop - chat.clientHeight < 120;
				body.replaceChildren(...renderBody(spec).filter(Boolean));
				if (nearBottom) scroll();
			},
		};
	}

	function addUserText(text) {
		chat.append(
			el(
				"div",
				{ class: "msg" },
				el("span", {
					class: "msg-avatar letter",
					style: "background:#3ba55c",
					text: "Y",
					"aria-hidden": "true",
				}),
				el(
					"div",
					{ class: "msg-head" },
					el("span", { class: "msg-name", text: "you" }),
					el("time", { class: "msg-time", text: time() }),
				),
				el("div", { class: "msg-text", text }),
			),
		);
	}

	function run(command, args) {
		addCommandLine(command.name);
		const handle = addBot();
		const sim = sims[command.name];
		handle.update(
			sim
				? sim(args, handle, ctx)
				: {
						ephemeral: true,
						content: `**/${command.name}** needs a real Discord chat to run. Add the bot and try it there.`,
						rows: stats
							? [
									[
										{
											label: "Add to Discord",
											style: "primary",
											href: stats.inviteUrl,
										},
									],
								]
							: undefined,
					},
		);
		scroll();
	}

	// -- picker --

	function openPicker(query) {
		const words = query.toLowerCase().split(/\s+/).filter(Boolean);
		state.results = commands
			.filter((c) => words.every((w) => c.name.includes(w)))
			.sort(
				(a, b) =>
					Number(b.name.startsWith(words[0] ?? "")) -
					Number(a.name.startsWith(words[0] ?? "")),
			);
		state.index = 0;
		renderPicker(query);
	}

	function renderPicker(query) {
		picker.hidden = false;
		input.setAttribute("aria-expanded", "true");

		const head = el(
			"div",
			{ class: "picker-head" },
			query
				? ["Commands matching ", el("b", { text: `/${query}` })]
				: "Commands",
		);
		if (!state.results.length) {
			picker.replaceChildren(
				head,
				el("div", {
					class: "picker-empty",
					text: "No command matches. Try /roll or /tictactoe.",
				}),
			);
			input.removeAttribute("aria-activedescendant");
			return;
		}

		picker.replaceChildren(
			head,
			...state.results.map((c, i) =>
				el(
					"button",
					{
						class: "pick",
						type: "button",
						role: "option",
						id: `pick-${i}`,
						"aria-selected": String(i === state.index),
						tabindex: "-1",
						onmousedown: (event) => event.preventDefault(),
						onclick: () => choose(c),
					},
					el("img", { src: avatar, alt: "", width: 24, height: 24 }),
					el("span", { class: "n", text: `/${c.name}` }),
					el("span", { class: "d", text: c.description }),
				),
			),
		);
		input.setAttribute("aria-activedescendant", `pick-${state.index}`);
		picker
			.querySelector('[aria-selected="true"]')
			?.scrollIntoView({ block: "nearest" });
	}

	function closePicker() {
		picker.hidden = true;
		input.setAttribute("aria-expanded", "false");
		input.removeAttribute("aria-activedescendant");
	}

	function move(delta) {
		state.index =
			(state.index + delta + state.results.length) % state.results.length;
		renderPicker(input.value.slice(1));
	}

	// -- composer --

	function setHint(text, error = false) {
		hint.textContent = text;
		hint.classList.toggle("error", error);
	}

	// Two player games need an opponent. In this demo a bot plays if you name nobody.
	const DEMO_OPPONENT = new Set(["games tictactoe", "games rockpaperscissors"]);
	const optionsOf = (command) =>
		command.options.map((o) =>
			DEMO_OPPONENT.has(command.name) && o.name === "user"
				? { ...o, required: false, demo: true }
				: o,
		);

	function choose(command) {
		state.command = { ...command, options: optionsOf(command) };
		command = state.command;
		closePicker();
		input.value = "";
		pill.textContent = `/${command.name}`;
		pill.hidden = false;

		opts.replaceChildren(
			...command.options.map((o) =>
				el(
					"label",
					{ class: "opt" },
					el(
						"span",
						{},
						o.name,
						o.required
							? el("b", { class: "req", text: "*", "aria-hidden": "true" })
							: null,
					),
					el("input", {
						type: "text",
						name: o.name,
						autocomplete: "off",
						spellcheck: "false",
						placeholder: o.demo
							? "a friend (optional)"
							: o.required
								? o.type === 6
									? "a name"
									: "required"
								: "optional",
						"aria-label": `${o.name}. ${o.description}${o.required ? " Required." : ""}`,
					}),
				),
			),
		);

		setHint(`/${command.name}: ${command.description}`);
		input.placeholder = command.options.length ? "" : "Press Enter to run";
		input.hidden = command.options.length > 0;
		(command.options.length ? opts.querySelector("input") : input).focus();
	}

	function clearCommand() {
		state.command = null;
		pill.hidden = true;
		opts.replaceChildren();
		input.hidden = false;
		input.placeholder = "Type / to run a command";
		setHint("");
		input.focus();
	}

	input.addEventListener("input", () => {
		if (!state.command && input.value.startsWith("/"))
			openPicker(input.value.slice(1));
		else closePicker();
	});

	input.addEventListener("keydown", (event) => {
		if (!picker.hidden && state.results.length) {
			if (event.key === "ArrowDown") {
				event.preventDefault();
				move(1);
				return;
			}
			if (event.key === "ArrowUp") {
				event.preventDefault();
				move(-1);
				return;
			}
			if (event.key === "Enter" || event.key === "Tab") {
				event.preventDefault();
				choose(state.results[state.index]);
				return;
			}
		}
		if (event.key === "Escape") closePicker();
		if (event.key === "Backspace" && state.command && !input.value)
			clearCommand();
	});

	opts.addEventListener("keydown", (event) => {
		if (event.key === "Escape") clearCommand();
		if (
			event.key === "Backspace" &&
			event.target.value === "" &&
			event.target === opts.querySelector("input")
		)
			clearCommand();
	});

	input.addEventListener("blur", () => setTimeout(closePicker, 120));

	form.addEventListener("submit", (event) => {
		event.preventDefault();

		if (state.command) {
			const args = {};
			let missing = null;
			for (const field of opts.querySelectorAll("input")) {
				args[field.name] = field.value.trim();
				const required = state.command.options.find(
					(o) => o.name === field.name,
				)?.required;
				field.setAttribute(
					"aria-invalid",
					String(Boolean(required && !args[field.name])),
				);
				if (required && !args[field.name] && !missing) missing = field;
			}
			if (missing) {
				setHint(`Fill in ${missing.name} first.`, true);
				missing.focus();
				return;
			}
			const command = state.command;
			clearCommand();
			run(command, args);
			return;
		}

		const text = input.value.trim();
		if (!text) return;
		input.value = "";
		closePicker();
		addUserText(text);
		if (!state.hinted) {
			state.hinted = true;
			const handle = addBot();
			handle.update({
				ephemeral: true,
				content:
					"This channel only understands slash commands. Type `/` to see them.",
			});
		}
		scroll();
	});

	// -- suggestions and first message --

	const byName = Object.fromEntries(commands.map((c) => [c.name, c]));
	$("suggest").replaceChildren(
		...[
			"fun roll",
			"games tictactoe",
			"games 2048",
			"fun rate",
			"fun 8ball",
			"games rockpaperscissors",
		]
			.filter((n) => byName[n])
			.map((n) =>
				el("button", {
					class: "chip",
					type: "button",
					text: `/${n}`,
					onclick: () => choose(byName[n]),
				}),
			),
	);

	if (byName["fun roll"]) run(byName["fun roll"], { dice: "2d6" });
}
