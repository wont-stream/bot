// Tiny PNG encoder and a 2048 board renderer. No native canvas. Runs in a Worker.
// The look matches the old canvas board: same palette, tile size, gap, and padding.

type Color = [number, number, number];

const hex = (value: string): Color => [
	Number.parseInt(value.slice(1, 3), 16),
	Number.parseInt(value.slice(3, 5), 16),
	Number.parseInt(value.slice(5, 7), 16),
];

const crcTable = (() => {
	const table = new Uint32Array(256);
	for (let n = 0; n < 256; n++) {
		let c = n;
		for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
		table[n] = c >>> 0;
	}
	return table;
})();

const crc32 = (bytes: Uint8Array) => {
	let c = 0xffffffff;
	for (const byte of bytes)
		c = (crcTable[(c ^ byte) & 0xff] as number) ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
};

const chunk = (type: string, data: Uint8Array) => {
	const out = new Uint8Array(12 + data.length);
	const view = new DataView(out.buffer);
	view.setUint32(0, data.length);
	for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
	out.set(data, 8);
	view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
	return out;
};

const deflate = async (bytes: Uint8Array): Promise<Uint8Array> => {
	const stream = new Blob([bytes as BlobPart])
		.stream()
		.pipeThrough(new CompressionStream("deflate"));
	return new Uint8Array(await new Response(stream).arrayBuffer());
};

class Canvas {
	readonly data: Uint8Array;

	constructor(
		readonly width: number,
		readonly height: number,
	) {
		this.data = new Uint8Array(width * height * 3);
	}

	private blend(x: number, y: number, color: Color, alpha: number) {
		if (x < 0 || y < 0 || x >= this.width || y >= this.height || alpha <= 0)
			return;
		const i = (y * this.width + x) * 3;
		for (let c = 0; c < 3; c++) {
			const dst = this.data[i + c] as number;
			this.data[i + c] = Math.round(dst + ((color[c] as number) - dst) * alpha);
		}
	}

	fillRect(x: number, y: number, w: number, h: number, color: Color) {
		for (let py = y; py < y + h; py++)
			for (let px = x; px < x + w; px++) this.blend(px, py, color, 1);
	}

	/** Rounded rectangle with smooth corners. */
	fillRoundRect(
		x: number,
		y: number,
		w: number,
		h: number,
		radius: number,
		color: Color,
		opacity = 1,
	) {
		const cx = x + w / 2;
		const cy = y + h / 2;
		const hx = w / 2 - radius;
		const hy = h / 2 - radius;

		for (let py = Math.floor(y); py < Math.ceil(y + h); py++) {
			for (let px = Math.floor(x); px < Math.ceil(x + w); px++) {
				const qx = Math.abs(px + 0.5 - cx) - hx;
				const qy = Math.abs(py + 0.5 - cy) - hy;
				const distance =
					Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
					Math.min(Math.max(qx, qy), 0) -
					radius;
				const coverage = Math.min(1, Math.max(0, 0.5 - distance));
				this.blend(px, py, color, coverage * opacity);
			}
		}
	}

	async toPng(): Promise<Uint8Array> {
		const stride = this.width * 3;
		const raw = new Uint8Array((stride + 1) * this.height);
		for (let y = 0; y < this.height; y++) {
			raw.set(
				this.data.subarray(y * stride, (y + 1) * stride),
				y * (stride + 1) + 1,
			);
		}

		const header = new Uint8Array(13);
		const view = new DataView(header.buffer);
		view.setUint32(0, this.width);
		view.setUint32(4, this.height);
		header[8] = 8; // bit depth
		header[9] = 2; // RGB

		const signature = Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10);
		const parts = [
			signature,
			chunk("IHDR", header),
			chunk("IDAT", await deflate(raw)),
			chunk("IEND", new Uint8Array(0)),
		];
		const png = new Uint8Array(parts.reduce((n, part) => n + part.length, 0));
		let offset = 0;
		for (const part of parts) {
			png.set(part, offset);
			offset += part.length;
		}
		return png;
	}
}

// 5x7 digits. `#` is a filled pixel.
const FONT: Record<string, string[]> = {
	"0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
	"1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
	"2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
	"3": [".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
	"4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
	"5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
	"6": [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
	"7": ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
	"8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
	"9": [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."],
};

const drawNumber = (
	canvas: Canvas,
	text: string,
	centerX: number,
	centerY: number,
	scale: number,
	color: Color,
) => {
	const gap = scale;
	const width = text.length * 5 * scale + (text.length - 1) * gap;
	const height = 7 * scale;
	let left = Math.round(centerX - width / 2);
	const top = Math.round(centerY - height / 2);

	for (const char of text) {
		const glyph = FONT[char];
		if (glyph) {
			glyph.forEach((line, gy) => {
				[...line].forEach((pixel, gx) => {
					if (pixel === "#")
						canvas.fillRect(
							left + gx * scale,
							top + gy * scale,
							scale,
							scale,
							color,
						);
				});
			});
		}
		left += 5 * scale + gap;
	}
};

const PALETTE = {
	bg: hex("#faf8ef"),
	board: hex("#bbada0"),
	empty: hex("#cdc1b4"),
	textDark: hex("#776e65"),
	textLight: hex("#f9f6f2"),
	unknown: hex("#3c3a32"),
	tiles: new Map<number, Color>([
		[2, hex("#eee4da")],
		[4, hex("#ede0c8")],
		[8, hex("#f2b179")],
		[16, hex("#f59563")],
		[32, hex("#f67c5f")],
		[64, hex("#f65e3b")],
		[128, hex("#edcf72")],
		[256, hex("#edcc61")],
		[512, hex("#edc850")],
		[1024, hex("#edc53f")],
		[2048, hex("#edc22e")],
	]),
};

/** `board` holds exponents (1 = 2, 2 = 4, ...). 0 is an empty tile. */
export const render2048 = async (board: number[], size = 4) => {
	const tile = 88;
	const gap = 12;
	const padding = 20;
	const total = padding * 2 + size * tile + (size - 1) * gap;

	const canvas = new Canvas(total, total);
	canvas.fillRect(0, 0, total, total, PALETTE.bg);

	const boardSize = size * tile + (size - 1) * gap + 16;
	canvas.fillRoundRect(
		padding - 8,
		padding - 8,
		boardSize,
		boardSize,
		8,
		PALETTE.board,
	);

	for (let r = 0; r < size; r++) {
		for (let c = 0; c < size; c++) {
			const x = padding + c * (tile + gap);
			const y = padding + r * (tile + gap);
			const exponent = board[r * size + c] ?? 0;
			const value = exponent > 0 ? 2 ** exponent : 0;

			canvas.fillRoundRect(
				x - 1,
				y - 1,
				tile + 2,
				tile + 2,
				7,
				[0, 0, 0],
				0.07,
			);
			canvas.fillRoundRect(
				x,
				y,
				tile,
				tile,
				6,
				value === 0
					? PALETTE.empty
					: (PALETTE.tiles.get(value) ?? PALETTE.unknown),
			);

			if (value !== 0) {
				const text = String(value);
				const scale = text.length <= 2 ? 6 : text.length === 3 ? 4 : 3;
				drawNumber(
					canvas,
					text,
					x + tile / 2,
					y + tile / 2 + 1,
					scale,
					value <= 4 ? PALETTE.textDark : PALETTE.textLight,
				);
			}
		}
	}

	return await canvas.toPng();
};
