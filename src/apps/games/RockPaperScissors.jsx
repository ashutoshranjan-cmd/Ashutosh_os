import React, { useState } from 'react';
import { RotateCcw, HandMetal, Hand, Scissors, Trophy } from 'lucide-react';

const CHOICES = [
    { id: 'rock', name: 'Rock', icon: HandMetal, bg: 'bg-red-500', hover: 'hover:bg-red-600', text: 'text-red-500' },
    { id: 'paper', name: 'Paper', icon: Hand, bg: 'bg-blue-500', hover: 'hover:bg-blue-600', text: 'text-blue-500' },
    { id: 'scissors', name: 'Scissors', icon: Scissors, bg: 'bg-yellow-500', hover: 'hover:bg-yellow-600', text: 'text-yellow-500' },
];

export function RockPaperScissors() {
    const [score, setScore] = useState({ player: 0, comp: 0 });
    const [lastMatch, setLastMatch] = useState(null); // { playerChoice, compChoice, result (win/loss/tie) }
    const [isAnimating, setIsAnimating] = useState(false);

    const playRound = (playerChoiceId) => {
        if (isAnimating) return;

        setIsAnimating(true);
        const compChoiceId = CHOICES[Math.floor(Math.random() * CHOICES.length)].id;

        let result = 'tie';
        if (
            (playerChoiceId === 'rock' && compChoiceId === 'scissors') ||
            (playerChoiceId === 'paper' && compChoiceId === 'rock') ||
            (playerChoiceId === 'scissors' && compChoiceId === 'paper')
        ) {
            result = 'win';
            setScore(prev => ({ ...prev, player: prev.player + 1 }));
        } else if (playerChoiceId !== compChoiceId) {
            result = 'loss';
            setScore(prev => ({ ...prev, comp: prev.comp + 1 }));
        }

        const playerOpt = CHOICES.find(c => c.id === playerChoiceId);
        const compOpt = CHOICES.find(c => c.id === compChoiceId);

        setTimeout(() => {
            setLastMatch({
                playerChoice: playerOpt,
                compChoice: compOpt,
                result
            });
            setIsAnimating(false);
        }, 600); // Fake animation delay for juiciness
    };

    const resetScore = () => {
        setScore({ player: 0, comp: 0 });
        setLastMatch(null);
    };

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl border border-gray-800">
            {/* Header Scoreboard */}
            <div className="flex items-center justify-between w-full mb-10 px-4">
                <div className="flex flex-col items-center">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-1">Player</span>
                    <span className="text-5xl font-black text-white">{score.player}</span>
                </div>
                <div className="text-gray-600 font-mono text-2xl font-bold">VS</div>
                <div className="flex flex-col items-center">
                    <span className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-1">Computer</span>
                    <span className="text-5xl font-black text-white">{score.comp}</span>
                </div>
            </div>

            {/* Battle Arena */}
            <div className="h-40 w-full bg-gray-900/50 rounded-xl mb-10 border border-gray-800 flex items-center justify-center relative overflow-hidden">
                {isAnimating ? (
                    <div className="flex items-center gap-8 animate-pulse text-gray-500">
                        <HandMetal size={48} className="animate-bounce" />
                        <span className="font-bold text-xl italic">VS</span>
                        <HandMetal size={48} className="animate-bounce" style={{ animationDelay: '0.1s' }} />
                    </div>
                ) : lastMatch ? (
                    <div className="flex items-center justify-between w-full px-12">
                        {/* Player Move */}
                        <div className={`flex flex-col items-center transform transition-transform ${lastMatch.result === 'win' ? 'scale-110' : lastMatch.result === 'loss' ? 'opacity-50 scale-90' : ''}`}>
                            <lastMatch.playerChoice.icon size={64} className={lastMatch.playerChoice.text} strokeWidth={1.5} />
                            <span className="text-white mt-2 font-bold">{lastMatch.playerChoice.name}</span>
                        </div>

                        {/* Result Badge */}
                        <div className={`px-4 py-2 rounded-full font-black uppercase tracking-wider text-sm shadow-xl z-10
                            ${lastMatch.result === 'win' ? 'bg-green-500 text-white' : lastMatch.result === 'loss' ? 'bg-red-500 text-white' : 'bg-gray-600 text-white'}
                        `}>
                            {lastMatch.result === 'win' ? 'You Win!' : lastMatch.result === 'loss' ? 'Comp Wins!' : 'Draw'}
                        </div>

                        {/* Comp Move */}
                        <div className={`flex flex-col items-center transform transition-transform ${lastMatch.result === 'loss' ? 'scale-110' : lastMatch.result === 'win' ? 'opacity-50 scale-90' : ''}`}>
                            <lastMatch.compChoice.icon size={64} className={lastMatch.compChoice.text} strokeWidth={1.5} />
                            <span className="text-white mt-2 font-bold">{lastMatch.compChoice.name}</span>
                        </div>
                    </div>
                ) : (
                    <div className="text-gray-500 text-lg font-medium flex items-center gap-2">
                        <Trophy size={20} />
                        Choose your weapon to start
                    </div>
                )}
            </div>

            {/* Controls */}
            <div className="flex gap-4 mb-8">
                {CHOICES.map(choice => (
                    <button
                        key={choice.id}
                        onClick={() => playRound(choice.id)}
                        disabled={isAnimating}
                        className={`
                            ${choice.bg} ${choice.hover} text-white p-6 rounded-2xl shadow-lg transform transition-all 
                            hover:-translate-y-2 hover:shadow-2xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                        `}
                    >
                        <choice.icon size={40} strokeWidth={2} />
                    </button> // Tooltip could be added but size handles it visually
                ))}
            </div>

            {/* Reset */}
            <button
                onClick={resetScore}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
                <RotateCcw size={14} />
                Reset Scores
            </button>
        </div>
    );
}
