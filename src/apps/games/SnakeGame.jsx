import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_DECREMENT = 2; // Speed increases as you eat
const MIN_SPEED = 60;

const DIRECTION = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 }
};

export function SnakeGame() {
    const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
    const [direction, setDirection] = useState(DIRECTION.RIGHT);
    const [food, setFood] = useState({ x: 15, y: 10 });
    const [isGameOver, setIsGameOver] = useState(false);
    const [isPaused, setIsPaused] = useState(true);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [speed, setSpeed] = useState(INITIAL_SPEED);

    // Refs for latest state to avoid stale closures in setTimeout
    const snakeRef = useRef(snake);
    const directionRef = useRef(direction);
    const isPausedRef = useRef(isPaused);
    const isGameOverRef = useRef(isGameOver);

    useEffect(() => { snakeRef.current = snake; }, [snake]);
    useEffect(() => { directionRef.current = direction; }, [direction]);
    useEffect(() => { isPausedRef.current = isPaused; }, [isPaused]);
    useEffect(() => { isGameOverRef.current = isGameOver; }, [isGameOver]);

    // Handle Keyboard Input
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Prevent scrolling
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
                e.preventDefault();
            }

            if (isGameOverRef.current) return;

            switch (e.key) {
                case 'ArrowUp':
                case 'w':
                case 'W':
                    if (directionRef.current.y === 0) setDirection(DIRECTION.UP);
                    break;
                case 'ArrowDown':
                case 's':
                case 'S':
                    if (directionRef.current.y === 0) setDirection(DIRECTION.DOWN);
                    break;
                case 'ArrowLeft':
                case 'a':
                case 'A':
                    if (directionRef.current.x === 0) setDirection(DIRECTION.LEFT);
                    break;
                case 'ArrowRight':
                case 'd':
                case 'D':
                    if (directionRef.current.x === 0) setDirection(DIRECTION.RIGHT);
                    break;
                case ' ':
                    setIsPaused(prev => !prev);
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const generateFood = useCallback((currentSnake) => {
        let newFood;
        while (true) {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE)
            };
            // Ensure food doesn't spawn on snake
            const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
            if (!onSnake) break;
        }
        return newFood;
    }, []);

    const resetGame = () => {
        setSnake([{ x: 10, y: 10 }]);
        setDirection(DIRECTION.RIGHT);
        setFood(generateFood([{ x: 10, y: 10 }]));
        setIsGameOver(false);
        setIsPaused(true);
        setScore(0);
        setSpeed(INITIAL_SPEED);
    };

    // Game Loop
    useEffect(() => {
        if (isPaused || isGameOver) return;

        const moveSnake = () => {
            const currentSnake = snakeRef.current;
            const head = currentSnake[0];
            const currentDir = directionRef.current;

            const newHead = {
                x: head.x + currentDir.x,
                y: head.y + currentDir.y
            };

            // Check grid collision
            if (
                newHead.x < 0 || newHead.x >= GRID_SIZE ||
                newHead.y < 0 || newHead.y >= GRID_SIZE
            ) {
                handleGameOver();
                return;
            }

            // Check self collision
            if (currentSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
                handleGameOver();
                return;
            }

            const newSnake = [newHead, ...currentSnake];

            // Check food collision
            if (newHead.x === food.x && newHead.y === food.y) {
                setScore(s => s + 10);
                setFood(generateFood(newSnake));
                setSpeed(s => Math.max(MIN_SPEED, s - SPEED_DECREMENT));
                // Don't pop tail if ate food
            } else {
                newSnake.pop(); // Remove tail
            }

            setSnake(newSnake);
        };

        const handleGameOver = () => {
            setIsGameOver(true);
            setIsPaused(true);
            setHighScore(prev => Math.max(prev, score));
        };

        const intervalId = setInterval(moveSnake, speed);
        return () => clearInterval(intervalId);
    }, [isPaused, isGameOver, speed, food, generateFood, score]);

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto bg-[#1a1a1a] p-6 rounded-2xl shadow-2xl border border-gray-800">
            {/* Header / Score */}
            <div className="flex justify-between w-full mb-6 px-2">
                <div className="flex flex-col">
                    <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Score</span>
                    <span className="text-3xl font-bold text-white leading-none">{score}</span>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Trophy size={14} className="text-[#df5622]" /> Best
                    </span>
                    <span className="text-3xl font-bold text-[#df5622] leading-none">{highScore}</span>
                </div>
            </div>

            {/* Game Board */}
            <div className="relative">
                <div
                    className="grid bg-[#0f0f0f] border-2 border-gray-800 rounded-xl overflow-hidden shadow-inner"
                    style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
                >
                    {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
                        const x = idx % GRID_SIZE;
                        const y = Math.floor(idx / GRID_SIZE);

                        const isSnakeHead = snake[0].x === x && snake[0].y === y;
                        const isSnakeBody = !isSnakeHead && snake.some(segment => segment.x === x && segment.y === y);
                        const isFood = food.x === x && food.y === y;

                        return (
                            <div
                                key={idx}
                                className="w-5 h-5 md:w-6 md:h-6"
                                style={{
                                    backgroundColor: isSnakeHead
                                        ? '#df5622' // Head color
                                        : isSnakeBody
                                            ? '#e87245' // Body color 
                                            : isFood
                                                ? '#27c93f' // Apple
                                                : 'transparent',
                                    borderRadius: isSnakeHead ? '4px' : isSnakeBody ? '2px' : isFood ? '50%' : '0'
                                }}
                            />
                        );
                    })}
                </div>

                {/* Overlays */}
                {(isPaused && !isGameOver) && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl z-10 transition-all">
                        <button
                            onClick={() => setIsPaused(false)}
                            className="bg-[#df5622] hover:bg-[#c64413] text-white rounded-full p-4 mb-4 transform hover:scale-110 transition-all shadow-lg shadow-[#df5622]/30"
                        >
                            <Play size={32} className="ml-1" />
                        </button>
                        <p className="text-gray-300 font-medium">Press SPACE or click to Play</p>
                    </div>
                )}

                {isGameOver && (
                    <div className="absolute inset-0 bg-red-900/40 backdrop-blur-md flex flex-col items-center justify-center rounded-xl z-10">
                        <h3 className="text-3xl font-black text-white mb-2 tracking-widest drop-shadow-md">GAME OVER</h3>
                        <p className="text-white/80 mb-6 font-medium">You scored {score} points</p>
                        <button
                            onClick={resetGame}
                            className="flex items-center gap-2 bg-white text-red-900 hover:bg-gray-200 px-6 py-3 rounded-full font-bold transition-all shadow-xl"
                        >
                            <RotateCcw size={20} />
                            Play Again
                        </button>
                    </div>
                )}
            </div>

            {/* Controls Info */}
            <div className="mt-8 text-center text-gray-500 text-sm">
                <p>Use <kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300 border border-gray-700">W</kbd> <kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300 border border-gray-700">A</kbd> <kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300 border border-gray-700">S</kbd> <kbd className="bg-gray-800 px-2 py-1 rounded text-gray-300 border border-gray-700">D</kbd> or Arrow Keys to move</p>
            </div>
        </div>
    );
}
