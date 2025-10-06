import styles from './Board.module.css'
import Square from "../Square.jsx"
import { useState } from "react"


function Board() {

    const [squares, setSquares] = useState(Array(9).fill(null))

    function handleClick(i) {
        const squaresCopy = squares.slice();
        squaresCopy[i] = "X";
        setSquares(squaresCopy);
    }

    let status;

    
    return <>
        <div className="status">{status}</div>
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
    </>
}

export default Board;