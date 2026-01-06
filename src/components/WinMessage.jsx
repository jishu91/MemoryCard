

import React from 'react'

const WinMessage = ({moves}) => {
  return (
    <>
      <h2 className="text-2xl font-bold text-green-600">🎉 Congratulations!</h2>
      <p className="mt-2 text-gray-700">
        You completed the game in <span className="font-semibold">{moves}</span>{" "}
        moves!
      </p>
    </>
  );
}

export default WinMessage