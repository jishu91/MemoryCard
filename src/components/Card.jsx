import React from "react";

const Card = ({ card, onClick }) => {
  return (
    <div
      onClick={() => onClick(card)}
      className={`
        w-24 h-24 rounded-xl shadow-md
    flex items-center justify-center text-4xl cursor-pointer
    transition-transform duration-200
        ${card.isFlipped ? "scale-105" : "scale-100"}
        ${
          card.isMatched
            ? "bg-green-400"
            : card.isFlipped
            ? "bg-blue-200"
            : "bg-white"
        }
      `}
    >
      {card.isFlipped ? card.value : "❓"}
    </div>
  );
};

export default Card;
