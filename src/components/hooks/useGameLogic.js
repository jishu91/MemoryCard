import { useState, useEffect } from "react";
export const useGameLogic = (cardValues) => {

    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);
    const [score, setScore] = useState(0);
    const [moves, setMoves] = useState(0);
    const [isLocked, setIsLocked] = useState(false);

    const shuffledArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    const initializeGame = () => {
        //suffel cards
        const suffled = shuffledArray(cardValues);

        const finalCards = suffled.map((value, index) => ({
            id: index,
            value,
            isFlipped: false,
            isMatched: false,
        }));

        setCards(finalCards);
        setIsLocked(false);
        setMoves(0);
        setScore(0);
        setMatchedCards([]);
        setFlippedCards([]);
    };

    useEffect(() => {
        initializeGame();
    }, []);

    const handleCardClick = (card) => {
        if (
            card.isFlipped ||
            card.isMatched ||
            isLocked ||
            flippedCards.length === 2
        ) {
            return;
        }
        //update card fliped state
        const newCards = cards.map((c) => {
            if (c.id === card.id) {
                return { ...c, isFlipped: true };
            } else {
                return c;
            }
        });

        setCards(newCards);

        const newFlippedCards = [...flippedCards, card.id];
        setFlippedCards(newFlippedCards);

        //check for match if two cards flipped
        if (flippedCards.length === 1) {
            setIsLocked(true);
            const firstCard = cards[flippedCards[0]];

            if (firstCard.value === card.value) {
                setTimeout(() => {
                    setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
                    setScore((prev) => prev + 1);
                    setCards((prev) =>
                        prev.map((c) => {
                            if (c.id === card.id || c.id === firstCard.id) {
                                return { ...c, isMatched: true };
                            } else {
                                return c;
                            }
                        })
                    );
                    setFlippedCards([]);
                    setIsLocked(false);
                }, 500);
            } else {
                //flip back card 1 & 2
                setTimeout(() => {
                    const flippedBackedCard = newCards.map((c) => {
                        if (newFlippedCards.includes(c.id) || c.id === card.id) {
                            return { ...c, isFlipped: false };
                        } else {
                            return c;
                        }
                    });
                    setCards(flippedBackedCard);

                    setFlippedCards([]);
                    setIsLocked(false);
                }, 1000);
            }

            setMoves((prev) => prev + 1);
        }
    };

    const isgameComplete = matchedCards.length === cardValues.length;

    return {
        cards, score, moves, isgameComplete, initializeGame, handleCardClick,
    };
};