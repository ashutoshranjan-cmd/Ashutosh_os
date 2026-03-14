import React, { useState } from "react";
import {
  Gamepad2,
  Zap,
  Trophy,
  Flame,
  Skull
} from "lucide-react";

import { SnakeGame } from "./games/SnakeGame";
import { TicTacToe } from "./games/TicTacToe";
import { GuessNumber } from "./games/GuessNumber";
import { RockPaperScissors } from "./games/RockPaperScissors";

export function ArcadeApp() {

  const [activeGame, setActiveGame] = useState("snake");

  const games = [
    {
      id: "snake",
      name: "Snake",
      icon: <Zap size={18} />,
      component: <SnakeGame />,
      color: "#00ff9c"
    },
    {
      id: "tictactoe",
      name: "Tic Tac Toe",
      icon: <Trophy size={18} />,
      component: <TicTacToe />,
      color: "#00d4ff"
    },
    {
      id: "guess",
      name: "Guess Number",
      icon: <Flame size={18} />,
      component: <GuessNumber />,
      color: "#ff7a18"
    },
    {
      id: "rps",
      name: "Rock Paper Scissors",
      icon: <Skull size={18} />,
      component: <RockPaperScissors />,
      color: "#ff00ff"
    }
  ];

  const active = games.find(g => g.id === activeGame);

  return (

    <div className="h-full w-full flex flex-col bg-[#0b0f24] text-white">

      {/* Header */}

      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">

        <div className="flex items-center gap-3">

          <Gamepad2 size={26} className="text-green-400"/>

          <h1 className="text-lg font-semibold tracking-wider">
            Arcade Hub
          </h1>

        </div>

        <span className="text-xs opacity-60">
          Retro Games Collection
        </span>

      </div>


      {/* Main Layout */}

      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}

        <div className="w-64 bg-[#121633] border-r border-white/10 p-4 flex flex-col gap-3">

          {games.map(game => {

            const activeItem = game.id === activeGame;

            return (

              <button
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                ${
                  activeItem
                    ? "bg-[#1e254d] shadow-lg"
                    : "hover:bg-[#1a2042]"
                }`}
                style={{
                  borderLeft: activeItem
                    ? `3px solid ${game.color}`
                    : "3px solid transparent"
                }}
              >

                <span style={{color: game.color}}>
                  {game.icon}
                </span>

                <span className="text-sm font-medium">
                  {game.name}
                </span>

              </button>

            );

          })}

          <div className="mt-auto text-xs opacity-40 pt-4 border-t border-white/10">
            Built with React
          </div>

        </div>


        {/* Game Screen */}

        <div className="flex-1 flex flex-col items-center justify-center p-8 overflow-auto">

          {/* Game Title */}

          <div className="mb-6 flex items-center gap-3">

            <span style={{color: active.color}}>
              {active.icon}
            </span>

            <h2 className="text-xl font-semibold">
              {active.name}
            </h2>

          </div>


          {/* Game Container */}

          <div
            className="w-full max-w-3xl p-6 rounded-xl bg-[#121633] border border-white/10 shadow-xl"
            style={{
              boxShadow: `0 0 20px ${active.color}22`
            }}
          >

            {active.component}

          </div>

        </div>

      </div>

    </div>

  );

}