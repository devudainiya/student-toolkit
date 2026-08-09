import React, { useState } from 'react';
import { Flashcard, FlashcardDeck } from '../../engine/study/types';
import { Layers, RotateCw, Check, X, Plus, Trash2, Download, Upload, Sparkles } from 'lucide-react';

export const FlashcardComponent: React.FC = () => {
  const [deck, setDeck] = useState<FlashcardDeck>({
    id: '1',
    title: 'Computer Science Core Concepts',
    description: 'Fundamental definitions for DSA, OS, and System Design.',
    cards: [
      { id: '1', front: 'What is Time Complexity of QuickSort in Worst Case?', back: 'O(n²) when the pivot selected is consistently the minimum or maximum element.' },
      { id: '2', front: 'Define ACID Properties in Relational Databases.', back: 'Atomicity, Consistency, Isolation, Durability.' },
      { id: '3', front: 'What is Virtual Memory?', back: 'A memory management technique that creates the illusion of a large main memory by paging data to secondary disk storage.' },
    ],
  });

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [knowCount, setKnowCount] = useState<number>(0);

  // New card state
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');

  const activeCard = deck.cards[currentIndex];

  const handleNext = (known: boolean) => {
    if (known) setKnowCount((c) => c + 1);
    setFlipped(false);
    if (currentIndex < deck.cards.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      alert(`Study Session Complete! You remembered ${knowCount + (known ? 1 : 0)} of ${deck.cards.length} cards.`);
      setCurrentIndex(0);
      setKnowCount(0);
    }
  };

  const addCard = () => {
    if (!newFront.trim() || !newBack.trim()) return;
    const newCard: Flashcard = {
      id: Date.now().toString(),
      front: newFront,
      back: newBack,
    };
    setDeck((prev) => ({ ...prev, cards: [...prev.cards, newCard] }));
    setNewFront('');
    setNewBack('');
  };

  const deleteCard = (id: string) => {
    setDeck((prev) => ({ ...prev, cards: prev.cards.filter((c) => c.id !== id) }));
  };

  return (
    <div className="space-y-6">
      {/* Flashcard Active Study Stage */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 text-center">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
          <span className="flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-blue-600" /> Deck: {deck.title}
          </span>
          <span>
            Card {currentIndex + 1} of {deck.cards.length}
          </span>
        </div>

        {/* The Card */}
        {activeCard ? (
          <div
            onClick={() => setFlipped(!flipped)}
            className="w-full h-64 rounded-3xl bg-linear-to-br from-slate-900 to-slate-800 text-slate-100 p-8 flex flex-col items-center justify-center cursor-pointer transition transform hover:scale-[1.01] shadow-2xl relative select-none"
          >
            <span className="absolute top-4 left-4 text-[10px] font-extrabold font-mono uppercase bg-blue-600 text-white px-2.5 py-1 rounded-full">
              {flipped ? 'ANSWER / BACK' : 'QUESTION / FRONT (Click to Flip)'}
            </span>

            <p className="text-lg sm:text-xl font-bold leading-relaxed max-w-xl text-center">
              {flipped ? activeCard.back : activeCard.front}
            </p>

            <span className="absolute bottom-4 right-4 text-xs font-bold text-slate-400 flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5" /> Tap to Flip
            </span>
          </div>
        ) : (
          <p className="text-sm text-slate-400 italic py-12">No flashcards in this deck yet. Add cards below!</p>
        )}

        {/* Action Trainer Buttons */}
        {activeCard && (
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => handleNext(false)}
              className="px-6 py-2.5 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold text-xs hover:bg-rose-200 transition flex items-center gap-1.5"
            >
              <X className="w-4 h-4" /> Need Review
            </button>
            <button
              onClick={() => handleNext(true)}
              className="px-6 py-2.5 rounded-2xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition flex items-center gap-1.5 shadow-md"
            >
              <Check className="w-4 h-4" /> Got It Right
            </button>
          </div>
        )}
      </div>

      {/* Card Creator Panel */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-600" /> Add Custom Flashcards
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Front (Question or Concept)"
            value={newFront}
            onChange={(e) => setNewFront(e.target.value)}
            className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
          />
          <input
            type="text"
            placeholder="Back (Answer or Explanation)"
            value={newBack}
            onChange={(e) => setNewBack(e.target.value)}
            className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
          />
        </div>

        <button
          onClick={addCard}
          className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition"
        >
          Add Flashcard to Deck
        </button>

        {/* Card List Table */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          {deck.cards.map((c, i) => (
            <div key={c.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-900 dark:text-slate-100">Card {i + 1}: {c.front}</span>
                <p className="text-[11px] text-slate-500 line-clamp-1">{c.back}</p>
              </div>
              <button onClick={() => deleteCard(c.id)} className="text-slate-400 hover:text-rose-600">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
