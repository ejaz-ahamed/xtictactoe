import { useState } from 'react';
import { createEmptyBoard, findWinningLine, isBoardFull, nextPlayer } from './game.js';
import './App.css';

const STARTING_PLAYER = 'X';
const INITIAL_SCORES = { X: 0, O: 0, draws: 0 };

function App() {
  const [board, setBoard] = useState(createEmptyBoard);
  const [turn, setTurn] = useState(STARTING_PLAYER);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [winningCells, setWinningCells] = useState([]);
  const [scores, setScores] = useState(INITIAL_SCORES);

  const isRoundOver = winner !== null || isDraw;

  function handleCellClick(index) {
    // Ignore clicks on filled cells and on a finished round.
    if (isRoundOver || board[index]) return;

    const nextBoard = board.slice();
    nextBoard[index] = turn;
    setBoard(nextBoard);

    const line = findWinningLine(nextBoard);
    if (line) {
      setWinner(turn);
      setWinningCells(line);
      setScores((prev) => ({ ...prev, [turn]: prev[turn] + 1 }));
      return;
    }

    if (isBoardFull(nextBoard)) {
      setIsDraw(true);
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      return;
    }

    setTurn(nextPlayer(turn));
  }

  // Clears the board for a new round but keeps the scores.
  function restartRound() {
    setBoard(createEmptyBoard());
    setTurn(STARTING_PLAYER);
    setWinner(null);
    setIsDraw(false);
    setWinningCells([]);
  }

  // Clears the board and sets every score back to zero.
  function resetAll() {
    restartRound();
    setScores(INITIAL_SCORES);
  }

  let status = `Turn: ${turn}`;
  if (winner) status = `Winner: ${winner}`;
  else if (isDraw) status = "It's a Draw!";

  return (
    <main className="page">
      <section className="game-card" aria-labelledby="game-title">
        <h1 id="game-title" className="game-title">
          Tic-Tac-Toe
        </h1>

        <div className="scores" aria-label="Scores">
          <span className="score score-x">{`X: ${scores.X}`}</span>
          <span className="score score-draws">{`Draws: ${scores.draws}`}</span>
          <span className="score score-o">{`O: ${scores.O}`}</span>
        </div>

        <p className="status" role="status" aria-live="polite">
          {status}
        </p>

        <div className="board" aria-label="Game board">
          {board.map((value, index) => {
            const isWinningCell = winningCells.includes(index);
            const isLocked = isRoundOver || Boolean(value);
            return (
              <button
                key={index}
                type="button"
                className={`cell square${isWinningCell ? ' win' : ''}`}
                data-testid={`cell-${index}`}
                aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}: ${value ?? 'empty'}`}
                aria-disabled={isLocked}
                onClick={() => handleCellClick(index)}
              >
                {value}
              </button>
            );
          })}
        </div>

        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={restartRound}>
            {winner ? 'Play Again' : 'Restart Round'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={resetAll}>
            Reset All
          </button>
        </div>
      </section>
    </main>
  );
}

export default App;
