import React, { useState, useEffect } from 'react';
import { RotateCcw, Target, ChevronUp, ChevronDown, CheckCircle2 } from 'lucide-react';

export function GuessNumber() {
    const [target, setTarget] = useState(0);
    const [guess, setGuess] = useState('');
    const [message, setMessage] = useState('Guess a number between 1 and 100');
    const [attempts, setAttempts] = useState(0);
    const [status, setStatus] = useState('playing'); // playing, won, lost
    const [history, setHistory] = useState([]);

    const MAX_ATTEMPTS = 10;

    useEffect(() => {
        startNewGame();
    }, []);

    const startNewGame = () => {
        setTarget(Math.floor(Math.random() * 100) + 1);
        setGuess('');
        setMessage('Guess a number between 1 and 100');
        setAttempts(0);
        setStatus('playing');
        setHistory([]);
    };

    const handleGuess = (e) => {
        e.preventDefault();

        if (status !== 'playing') return;

        const numGuess = parseInt(guess, 10);
        if (isNaN(numGuess) || numGuess < 1 || numGuess > 100) {
            setMessage('Please enter a valid number between 1 and 100.');
            return;
        }

        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        let resultMsg = '';
        let hint = '';

        if (numGuess === target) {
            resultMsg = `Correct! You found it in ${newAttempts} tries.`;
            hint = 'correct';
            setStatus('won');
        } else if (newAttempts >= MAX_ATTEMPTS) {
            resultMsg = `Game Over! The number was ${target}.`;
            hint = 'wrong';
            setStatus('lost');
        } else if (numGuess > target) {
            resultMsg = 'Too High!';
            hint = 'high';
        } else {
            resultMsg = 'Too Low!';
            hint = 'low';
        }

        setMessage(resultMsg);
        setHistory([{ guess: numGuess, hint }, ...history]);
        setGuess('');
    };

    return (
        <div className="flex flex-col items-center justify-start w-full max-w-md mx-auto bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl border border-gray-800 h-[500px]">
            {/* Header */}
            <div className="text-center mb-6 w-full">
                <h1 className="text-3xl font-bold text-[#df5622] mb-2 flex items-center justify-center gap-2">
                    <Target size={28} />
                    Guess Number
                </h1>
                <div className="flex justify-between items-center text-sm font-medium mt-4">
                    <span className="text-gray-400">Attempts: <span className="text-white">{attempts} / {MAX_ATTEMPTS}</span></span>
                    {status === 'playing' ? (
                        <div className="w-32 bg-gray-800 rounded-full h-2 overflow-hidden">
                            <div
                                className={`h-full transition-all ${attempts > 7 ? 'bg-red-500' : 'bg-blue-500'}`}
                                style={{ width: `${(attempts / MAX_ATTEMPTS) * 100}%` }}
                            />
                        </div>
                    ) : (
                        <span className={status === 'won' ? 'text-green-400' : 'text-red-400'}>
                            {status === 'won' ? 'Victory!' : 'Defeat'}
                        </span>
                    )}
                </div>
            </div>

            {/* Message Area */}
            <div className={`w-full p-4 rounded-lg text-center mb-6 font-medium text-lg border
                ${status === 'won' ? 'bg-green-900/30 text-green-400 border-green-800'
                    : status === 'lost' ? 'bg-red-900/30 text-red-400 border-red-800'
                        : 'bg-gray-800/50 text-gray-200 border-gray-700'}
            `}>
                {message}
            </div>

            {/* Input Form */}
            {status === 'playing' ? (
                <form onSubmit={handleGuess} className="w-full flex gap-3 mb-8">
                    <input
                        type="number"
                        min="1" max="100"
                        value={guess}
                        onChange={(e) => setGuess(e.target.value)}
                        placeholder="Enter 1-100"
                        className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-lg focus:outline-none focus:border-[#df5622] text-center"
                        autoFocus
                    />
                    <button
                        type="submit"
                        className="bg-[#df5622] hover:bg-[#c64413] text-white px-6 font-bold rounded-xl transition-colors"
                    >
                        Guess
                    </button>
                </form>
            ) : (
                <button
                    onClick={startNewGame}
                    className="w-full mb-8 flex items-center justify-center gap-2 bg-white text-gray-900 hover:bg-gray-200 px-6 py-3 rounded-xl font-bold transition-colors"
                >
                    <RotateCcw size={18} />
                    Play Again
                </button>
            )}

            {/* History Log */}
            <div className="w-full flex-1 overflow-y-auto custom-scroll flex flex-col gap-2 relative border-t border-gray-800 pt-4">
                {history.length === 0 && <p className="text-gray-500 text-center text-sm absolute inset-0 flex items-center justify-center">No guesses yet</p>}

                {history.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-gray-800/50 px-4 py-2 rounded-lg text-sm">
                        <span className="text-gray-300">Guess: <span className="font-bold text-white text-base ml-1">{item.guess}</span></span>

                        <span className="flex items-center gap-1 font-medium">
                            {item.hint === 'high' && <><ChevronDown size={16} className="text-red-400" /><span className="text-red-400">Too High</span></>}
                            {item.hint === 'low' && <><ChevronUp size={16} className="text-blue-400" /><span className="text-blue-400">Too Low</span></>}
                            {item.hint === 'correct' && <><CheckCircle2 size={16} className="text-green-400" /><span className="text-green-400">Correct</span></>}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
