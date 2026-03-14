import React, { useState } from 'react';
import { RotateCcw, X, Circle } from 'lucide-react';

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

export function TicTacToe() {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);

    const checkWinner = (squares) => {
        for (let i = 0; i < WINNING_COMBINATIONS.length; i++) {
            const [a, b, c] = WINNING_COMBINATIONS[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return { winner: squares[a], line: [a, b, c] };
            }
        }
        return null;
    };

    const handleClick = (i) => {
        if (board[i] || checkWinner(board)) return;

        const newBoard = [...board];
        newBoard[i] = xIsNext ? 'X' : 'O';
        setBoard(newBoard);
        setXIsNext(!xIsNext);
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setXIsNext(true);
    };

    const winInfo = checkWinner(board);
    const winner = winInfo?.winner;
    const isDraw = !winner && board.every(square => square !== null);
    const winningLine = winInfo?.line || [];

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl border border-gray-800">
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
                    Tic Tac Toe
                </h1>
                <p className="text-gray-400 font-medium h-6">
                    {winner ? (
                        <span className="text-green-400">Winner: {winner}</span>
                    ) : isDraw ? (
                        <span className="text-yellow-400">Draw!</span>
                    ) : (
                        <span>Next Player: <span className={xIsNext ? "text-blue-400" : "text-purple-400"}>{xIsNext ? "X" : "O"}</span></span>
                    )}
                </p>
            </div>

            {/* Board */}
            <div className="grid grid-cols-3 gap-3 mb-8 bg-gray-800 p-3 rounded-xl">
                {board.map((square, i) => {
                    const isWinningSquare = winningLine.includes(i);
                    return (
                        <button
                            key={i}
                            onClick={() => handleClick(i)}
                            className={`w-20 h-20 rounded-lg text-4xl flex items-center justify-center transition-all duration-200 shadow-md
                                ${!square && !winner ? 'hover:bg-gray-700 bg-gray-800 cursor-pointer' : 'bg-gray-800 cursor-default'}
                                ${isWinningSquare ? 'ring-2 ring-green-400 bg-gray-700' : ''}
                            `}
                        >
                            {square === 'X' && <X size={48} className="text-blue-400" strokeWidth={2.5} />}
                            {square === 'O' && <Circle size={40} className="text-purple-400" strokeWidth={3} />}
                        </button>
                    );
                })}
            </div>

            {/* Controls */}
            <button
                onClick={resetGame}
                className="flex items-center gap-2 bg-[#df5622] hover:bg-[#c64413] text-white px-6 py-2.5 rounded-full font-bold transition-colors w-full justify-center"
            >
                <RotateCcw size={18} />
                Restart Game
            </button>
        </div>
    );
}
