// In-memory stand-in for the GAMES Durable Object namespace.
// For `bun run src/worker/shim.ts` and tests. NOT used in production.
import type { DurableObjectNamespace } from "@cloudflare/workers-types";
import { GameRoom } from "../games/room";
import type { Env } from "../types";

class LocalStorage {
	private data = new Map<string, unknown>();
	alarmAt: number | null = null;

	async get<T>(key: string) {
		return structuredClone(this.data.get(key)) as T | undefined;
	}
	async put(key: string, value: unknown) {
		this.data.set(key, structuredClone(value));
	}
	async deleteAll() {
		this.data.clear();
	}
	async setAlarm(time: number) {
		this.alarmAt = time;
	}
	async deleteAlarm() {
		this.alarmAt = null;
	}
}

export class LocalRoom {
	readonly storage = new LocalStorage();
	private readonly room: GameRoom;
	private queue: Promise<unknown> = Promise.resolve();
	private timer: ReturnType<typeof setTimeout> | undefined;

	constructor(env: () => Env) {
		const state = {
			storage: this.storage,
			blockConcurrencyWhile: <T>(fn: () => Promise<T>) => {
				const run = this.queue.then(fn, fn);
				this.queue = run.catch(() => undefined);
				return run;
			},
		};
		this.room = new GameRoom(
			state as unknown as ConstructorParameters<typeof GameRoom>[0],
			new Proxy({} as Env, { get: (_, key) => env()[key as keyof Env] }),
		);
	}

	async fetch(url: string, init: { method?: string; body?: string }) {
		const response = await this.room.fetch(new Request(url, init));
		this.schedule();
		return response;
	}

	async runAlarm() {
		this.storage.alarmAt = null;
		await this.room.alarm();
		this.schedule();
	}

	private schedule() {
		clearTimeout(this.timer);
		if (this.storage.alarmAt === null) return;
		this.timer = setTimeout(
			() => this.runAlarm(),
			Math.max(0, this.storage.alarmAt - Date.now()),
		);
		this.timer.unref?.();
	}
}

export const createLocalGames = (env: () => Env) => {
	const rooms = new Map<string, LocalRoom>();
	return {
		rooms,
		idFromName: (name: string) => name,
		get: (id: string) => {
			let room = rooms.get(id);
			if (!room) {
				room = new LocalRoom(env);
				rooms.set(id, room);
			}
			return room;
		},
	} as unknown as DurableObjectNamespace & { rooms: Map<string, LocalRoom> };
};
