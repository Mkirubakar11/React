import { useState } from "react";
import "./App.css";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [isXTurn, setIsXTurn] = useState(true);

  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (currentBoard) => {
    for (const pattern of winningPatterns) {
      const [a, b, c] = pattern;

      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[b] === currentBoard[c]
      ) {
        return currentBoard[a];
      }
    }

    return null;
  };

  const handleCellClick = (index) => {
    if (board[index] || checkWinner(board)) {
      return;
    }

    const newBoard = [...board];

    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  const winner = checkWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== "");

  const resetGame = () => {
    setBoard(Array(9).fill(""));
    setIsXTurn(true);
  };

  return (
    <div className="game-container">
      <div className="game-card">

        <p className="subtitle">REACT GAME</p>

        <h1>Tic-Tac-Toe</h1>

        {winner ? (
          <h2 className="result">🎉 Player {winner} Wins!</h2>
        ) : isDraw ? (
          <h2 className="result">🤝 It's a Draw!</h2>
        ) : (
          <h2 className="turn">
            Player {isXTurn ? "X" : "O"}'s Turn
          </h2>
        )}

        <div className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              className={`cell ${cell}`}
              onClick={() => handleCellClick(index)}
            >
              {cell}
            </button>
          ))}
        </div>

        <button className="reset-button" onClick={resetGame}>
          New Game
        </button>

      </div>
    </div>
  );
}

export default App;