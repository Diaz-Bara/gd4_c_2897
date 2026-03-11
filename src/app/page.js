'use client';

import React, { useState, useEffect } from 'react';

// Pastikan ejaannya benar: GameBoard
import GameBoard from './components/GameBoard'; 
import ScoreBoard from './components/ScoreBoard';

import { FaAppleAlt, FaLemon, FaHeart, FaStar } from 'react-icons/fa';

const Icons = [
  { icon: FaAppleAlt, color: '#FF6B6B' },
  { icon: FaLemon, color: '#FFD93D' },
  { icon: FaHeart, color: '#FF6B6B' },
  { icon: FaStar, color: '#FFD93D' },
];

const shufflearray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createCards = () => {
  const paired = Icons.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);
  return shufflearray(paired);
};

export default function Home() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    setCards(createCards());
  }, []);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(card => card.id === firstId);
      const secondCard = cards.find(card => card.id === secondId);

      setMoves(prev => prev + 1);

      if (firstCard.pairId === secondCard.pairId) {
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);
      } else {
        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedCards, cards]);

  const handleFlip = (id) => {
    if (flippedCards.length < 2 && !flippedCards.includes(id) && !matchedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }
  };

  const resetGame = () => {
    setCards(createCards());
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-900 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-white mb-8">Memory Card Game</h1>
      {/* matchedCount dibagi 2 karena matchedCards berisi ID individu, bukan ID pasangan */}
      <ScoreBoard 
        moves={moves} 
        matchedCount={matchedCards.length / 2} 
        totalPairs={Icons.length} 
        onReset={resetGame} 
      />
      <GameBoard 
        cards={cards} 
        flippedCards={flippedCards} 
        matchedCards={matchedCards} 
        onFlip={handleFlip} 
      />
    </div>
  );
}