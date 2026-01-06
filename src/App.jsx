
import GameHeader from "./components/GameHeader";
import Card from "./components/Card";
import WinMessage from "./components/WinMessage";
import { useGameLogic } from "./components/hooks/UseGameLogic";

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍉",
  "🍓",
  "🍍",
  "🥭",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍉",
  "🍓",
  "🍍",
  "🥭",
  "🍒",
];

function App() {
  const {cards, score, moves, isgameComplete, initializeGame, handleCardClick} = useGameLogic(cardValues);

  return (
    <>
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-start py-10 text-white">
        <GameHeader score={score} moves={moves} onReset={initializeGame} />

        {isgameComplete && <WinMessage moves={moves} />}

        <div className="grid grid-cols-4 gap-4 -mt-60">
          {cards.map((card, index) => (
            <Card key={index} card={card} onClick={handleCardClick} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
