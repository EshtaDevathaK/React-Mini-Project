// index.jsx

// 🍼 this is board positions for tic tac toe
// 🎤 helps us visualize indexes in the squares array
// 0 1 2
// 3 4 5
// 6 7 8

import { useEffect, useState } from "react";
import "./styles.css";

// 🍼 small box component
// 🎤 a pure reusable component that takes value + click handler
function Square({ value, onClick }) {
  return (
    <button onClick={onClick} className="square">
      {value} {/* 🍼 show "X" or "O" here, 🎤 props driven rendering */}
    </button>
  );
}

export default function TicTacToe() {
  // 🍼 store 9 squares
  // 🎤 state array representing board cells
  const [squares, setSquares] = useState(Array(9).fill(""));

  // 🍼 track whose turn (X first)
  // 🎤 boolean flag, true = X, false = O
  const [isXTurn, setIsXTurn] = useState(true);

  // 🍼 store game text
  // 🎤 reactive status message (turn, win, draw)
  const [status, setStatus] = useState("");

  // 🍼 check winner
  // 🎤 compares board against all 8 possible winning patterns
  function getWinner(squares) {
    const winningPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
      [0, 3, 6],
      [1, 4, 7],
    ];

    // 🍼 loop each pattern
    // 🎤 destructure indexes and check equality of values
    for (let i = 0; i < winningPatterns.length; i++) {
      const [x, y, z] = winningPatterns[i];

      if (
        squares[x] && // 🍼 not empty
        squares[x] === squares[y] && // 🍼 first same as second
        squares[x] === squares[z] // 🍼 first same as third
      ) {
        return squares[x]; // 🎤 return the winner symbol
      }
    }
    return null; // 🎤 no winner yet
  }

  // 🍼 when box clicked
  // 🎤 immutably copy state, block invalid moves, update turn + board
  function handleClick(getCurrentSquare) {
    let cpySquares = [...squares]; // 🎤 shallow copy for immutability

    // 🍼 if winner already or square filled → stop
    if (getWinner(cpySquares) || cpySquares[getCurrentSquare]) return;

    // 🍼 put X or O
    cpySquares[getCurrentSquare] = isXTurn ? "X" : "O";

    // 🍼 flip turn
    setIsXTurn(!isXTurn);

    // 🍼 update board
    setSquares(cpySquares);
  }

  // 🍼 reset game
  // 🎤 clears board and resets turn to X
  function handleRestart() {
    setIsXTurn(true);
    setSquares(Array(9).fill(""));
  }

  // 🍼 auto update text when board/turn changes
  // 🎤 side-effect hook reacts to squares or isXTurn
  useEffect(() => {
    if (!getWinner(squares) && squares.every((item) => item !== "")) {
      // 🍼 board full and no winner
      setStatus(`This is a draw ! Please restart the game`);
    } else if (getWinner(squares)) {
      // 🍼 someone won
      setStatus(`Winner is ${getWinner(squares)}. Please restart the game`);
    } else {
      // 🍼 game still running
      setStatus(`Next player is ${isXTurn ? "X" : "O"}`);
    }
  }, [squares, isXTurn]);

  console.log(squares); // 🎤 helpful debugging state

  return (
    <div className="tic-tac-toe-container">
      {/* 🍼 first row of 3 */}
      <div className="row">
        <Square value={squares[0]} onClick={() => handleClick(0)} />
        <Square value={squares[1]} onClick={() => handleClick(1)} />
        <Square value={squares[2]} onClick={() => handleClick(2)} />
      </div>

      {/* 🍼 second row */}
      <div className="row">
        <Square value={squares[3]} onClick={() => handleClick(3)} />
        <Square value={squares[4]} onClick={() => handleClick(4)} />
        <Square value={squares[5]} onClick={() => handleClick(5)} />
      </div>

      {/* 🍼 third row */}
      <div className="row">
        <Square value={squares[6]} onClick={() => handleClick(6)} />
        <Square value={squares[7]} onClick={() => handleClick(7)} />
        <Square value={squares[8]} onClick={() => handleClick(8)} />
      </div>

      {/* 🍼 game status text */}
      <h1>{status}</h1>

      {/* 🍼 reset button */}
      <button onClick={handleRestart}>Restart</button>
    </div>
  );
}

// App.jsx
// import TicTacToe from "./index";  // 👈 bring in your TicTacToe component

// export default function App() {
//   return (
//     <div>
//       <TicTacToe />
//     </div>
//   );
// }



// 🍼 Baby Comments (7 points)

// Square button shows X or O inside. 👶

// squares is like a 9-box memory that remembers what is written.

// isXTurn tells whose chance it is – X or O.

// getWinner checks who made 3 same marks in a line.

// handleClick puts X or O in the clicked box.

// handleRestart makes all boxes empty again.

// useEffect keeps updating message – “Next turn / Winner / Draw”.

// 🎤 Interview Comments (7 points)

// Component Reusability → Square is isolated so UI logic (button) is decoupled from game logic.

// State Management → useState ensures the UI re-renders when squares or turn change.

// Immutability → We copy squares (let cpySquares = [...squares]) before updating, preventing mutation bugs.

// Winner Logic → Predefined winningPatterns arrays let us run O(n) check instead of complex conditional spaghetti.

// Guard Clause → In handleClick, we skip updating if the game already has a winner or the box is filled → prevents invalid overwrites.

// Side Effects → useEffect acts as a state observer, syncing status text with current board state dynamically.

// UI/UX Reset → handleRestart ensures the whole game resets cleanly (turn reset + board reset), improving replayability