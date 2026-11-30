import { game2048 } from "./impl/2048";
import { connect4 } from "./impl/connect4";
import { flood } from "./impl/flood";
import { memory } from "./impl/memory";
import { minesweeper } from "./impl/minesweeper";
import { rockPaperScissors } from "./impl/rps";
import { ticTacToe } from "./impl/tictactoe";
import type { GameDefinition } from "./types";

// Keys are the `/games` subcommand names.
// biome-ignore lint/suspicious/noExplicitAny: each game has its own state type
export const games: Record<string, GameDefinition<any>> = {
	"2048": game2048,
	connectfour: connect4,
	flood,
	memorymatcher: memory,
	minesweeper,
	rockpaperscissors: rockPaperScissors,
	tictactoe: ticTacToe,
};

/** Names shown in the invite message. */
export const versusNames: Record<string, string> = {
	connectfour: "Connect 4",
	rockpaperscissors: "Rock Paper Scissors",
	tictactoe: "Tic Tac Toe",
};
