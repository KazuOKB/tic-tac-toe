import { useState } from "react";

// 子コンポーネント(親からpropsを受け取る)
function Square({value, onSquareClick}) {
  return (
    <button className = "square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// 親コンポーネント(今だと最初に描画されるコンポーネント)
export default function Board() {
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));

  function handleClick(i) {
    if (squares[i]) {
      return;
    }
    // Reactのstateは不変(immutable)であるべきなので、直接変更せずコピーを作成してから更新する
    const nextSquares = squares.slice();
    if (xIsNext){
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = "O";
    }
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  return (
    //コンポーネントは1つのReact要素を返す必要があるのでまとめる
    <>
      <div className="board-row">
        {/* ここで Board が Square を“描画している” */}
        {/* JSX の { ... } の中はその場で評価されるが、関数だとレンダー中は関数の定義だけで実行はしない */}
        <Square value={squares[0]} onSquareClick={() => handleClick(0)}/>
        <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
        <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
        <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
        <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
        <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
        <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
      </div>
    </>
  );
}
