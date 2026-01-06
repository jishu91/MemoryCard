import React from 'react'

const GameHeader = ({score, moves, onReset}) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white gap-6 -mt-70">
      <h1 className="text-4xl font-bold tracking-wide">Memory Card Game</h1>

      <div className="flex gap-10 bg-gray-800 px-8 py-4 rounded-xl shadow-lg">
        <div className="flex items-center gap-2 text-lg">
          <span className="font-semibold text-gray-400">Score:</span>
          <span className="font-bold text-green-400">{score}</span>
        </div>

        <div className="flex items-center gap-2 text-lg">
          <span className="font-semibold text-gray-400">Movies:</span>
          <span className="font-bold text-blue-400">{moves} </span>
        </div>
      </div>
      <button
        className="px-6 py-2 rounded-xl
        bg-blue-600 text-white font-semibold
        shadow-md
        hover:bg-blue-700
        active:scale-95
        transition-all duration-200"
        onClick={onReset}
      >
        New Game
      </button>
    </div>
  );
}

export default GameHeader