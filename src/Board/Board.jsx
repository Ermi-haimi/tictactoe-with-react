import styles from './Board.module.css'
import Square from "../Square.jsx"
import { useState } from "react"


function Board() {

    const [squares, setSquares] = useState(Array(9).fill(null));
    const [isItX, setIsItX] = useState(true);

    function handleClick(i) {
       if (squares[i]) {
      return;
    }
        const squaresCopy = squares.slice();
        
    if (isItX || calculateWinner(squares)) {
      squaresCopy[i] = "X";
    } else {
      squaresCopy[i] = "O";
    }
    setSquares(squaresCopy);
    setIsItX(!isItX);
    }
    const winner = calculateWinner(squares);
    let status;

    if (winner) {
    status = "Winner: " + winner;
    } else {
      status = "Next player: " + (isItX ? "X" : "O");
  }
  
  function resetGame() {
    const nextSquares = squares.slice();
    nextSquares.fill();
    setSquares(nextSquares);
  }

    
    return <>
      <div className={styles.status}>{status}</div>
        <div className={styles.board}>
            <Square value={squares[0]} onSquareClick={()=>handleClick(0)}/>
            <Square value={squares[1]} onSquareClick={()=>handleClick(1)}/>
            <Square value={squares[2]} onSquareClick={()=>handleClick(2)}/>
           
            <Square value={squares[3]} onSquareClick={()=>handleClick(3)}/>
            <Square value={squares[4]} onSquareClick={()=>handleClick(4)}/>
            <Square value={squares[5]} onSquareClick={()=>handleClick(5)}/>
            
            <Square value={squares[6]} onSquareClick={()=>handleClick(6)}/>
            <Square value={squares[7]} onSquareClick={()=>handleClick(7)}/>
            <Square value={squares[8]} onSquareClick={()=>handleClick(8)}/>

      </div>
      <button className={styles.resetbtn} onClick={resetGame}>Reset</button>
    </>
}

function calculateWinner(squares) {
     const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

export default Board;