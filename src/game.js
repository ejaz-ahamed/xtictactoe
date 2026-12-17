export const BOARD_SIZE = 9;

export const createEmptyBoard = () => Array(BOARD_SIZE).fill(null);

// Every row, column and diagonal that wins the round.
export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/** Returns the three winning cell indexes, or null when nobody has won yet. */
export function findWinningLine(board) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}

export const isBoardFull = (board) => board.every(Boolean);

export const nextPlayer = (player) => (player === 'X' ? 'O' : 'X');
