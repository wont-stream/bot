import type {
	APIActionRowComponent,
	APIButtonComponent,
	APIEmbed,
} from "discord-api-types/v10";

export interface Player {
	id: string;
	name: string;
	avatar: string;
}

/** Everything a game needs to know about who is playing. */
export interface Ctx {
	/** Game id. It is the interaction id of the slash command. Used in button ids. */
	id: string;
	player: Player;
	opponent: Player | null;
}

export type Row = APIActionRowComponent<APIButtonComponent>;

export interface GameFile {
	name: string;
	data: Uint8Array;
}

/** A message the game wants to show. */
export interface Rendered {
	content?: string;
	embeds?: APIEmbed[];
	components?: Row[];
	files?: GameFile[];
	allowedMentions?: { parse: ("users" | "roles" | "everyone")[] };
}

export type ClickResult =
	/** The user MUST NOT click this. Private message, no state change. */
	| { type: "deny"; message: string }
	/** Nothing to show. Acknowledge the click. */
	| { type: "ack" }
	/** Replace the game message. `end` stops the game. */
	| { type: "update"; render: Rendered; end?: boolean }
	/** Private message to the clicker. `end` also replaces the game message and stops the game. */
	| { type: "private"; message: string; end?: Rendered };

/** A game is pure logic over JSON state. The Durable Object stores the state. */
export interface GameDefinition<S> {
	/** Needs an opponent (`user` option) and an accept/reject step. */
	versus: boolean;
	/** Idle time before the game ends. */
	timeoutMs: number;
	notPlayerMessage: (ctx: Ctx) => string;
	create: () => S;
	/** The first game message. */
	start: (state: S, ctx: Ctx) => Rendered | Promise<Rendered>;
	/** Handle one button. MAY change `state` in place. */
	click: (
		state: S,
		ctx: Ctx,
		userId: string,
		action: string,
	) => ClickResult | Promise<ClickResult>;
	/** The final message when the game ends because nobody clicked. */
	timeout: (state: S, ctx: Ctx) => Rendered | Promise<Rendered>;
}
