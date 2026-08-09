import React, { useState } from 'react';
import { RotateCw, ChevronLeft, ChevronRight, Plus, Trash2, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

interface Flashcard {
  id: string;
  question: string;
  answer: string;
}

export const FlashcardMakerComponent: React.FC = () => {
  const [cards, setCards] = useState<Flashcard[]>([
    { id: '1', question: 'What is Mitochondria?', answer: 'The powerhouse of the cell, generating ATP through cellular respiration.' },
    { id: '2', question: 'What is Big O notation O(1)?', answer: 'Constant time complexity, independent of the input data size.' },
    { id: '3', question: 'When was the Declaration of Independence signed?', answer: 'July 4, 1776 in Philadelphia, Pennsylvania.' },
  ]);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [score, setScore] = useState<{ correct: number; incorrect: number }>({ correct: 0, incorrect: 0 });
  const [newQuestion, setNewQuestion] = useState<string>('');
  const [newAnswer, setNewAnswer] = useState<string>('');

  const currentCard = cards[currentIndex] || { id: '0', question: 'No Cards', answer: 'Add a new card below' };

  const addCard = () => {
    if (!newQuestion.trim() || !newAnswer.trim()) return;
    const card: Flashcard = {
      id: Date.now().toString(),
      question: newQuestion,
      answer: newAnswer,
    };
    setCards([...cards, card]);
    setNewQuestion('');
    setNewAnswer('');
  };

  const markCard = (isCorrect: boolean) => {
    setScore(s => ({
      correct: isCorrect ? s.correct + 1 : s.correct,
      incorrect: !isCorrect ? s.incorrect + 1 : s.incorrect,
    }));
    nextCard();
  };

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore({ correct: 0, incorrect: 0 });
  };

  return (
    <div className="space-y-6">
      {/* Quiz Progress & Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
        <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          Card {currentIndex + 1} of {cards.length}
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Correct: {score.correct}
          </span>
          <span className="text-red-500 dark:text-red-400 flex items-center gap-1">
            <XCircle className="w-4 h-4" /> Review: {score.incorrect}
          </span>
          <button
            onClick={resetQuiz}
            className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 flex items-center gap-1 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Score
          </button>
        </div>
      </div>

      {/* Main Flashcard Stage */}
      <div className="flex flex-col items-center">
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="w-full max-w-xl h-64 sm:h-72 cursor-pointer bg-white dark:bg-slate-900 border-2 border-blue-500/30 dark:border-blue-400/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-xl transition-all duration-300 relative select-none"
        >
          <span className="absolute top-4 left-4 text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
            {isFlipped ? 'ANSWER' : 'QUESTION'}
          </span>
          <RotateCw className="absolute top-4 right-4 w-4 h-4 text-slate-400" />

          <p className="text-lg sm:text-xl font-medium text-slate-900 dark:text-slate-100 leading-relaxed px-4">
            {isFlipped ? currentCard.answer : currentCard.question}
          </p>

          <span className="absolute bottom-4 text-xs text-slate-400">
            Click to {isFlipped ? 'see question' : 'flip answer'}
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={prevCard}
            className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition text-slate-700 dark:text-slate-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => markCard(false)}
            className="px-4 py-2 bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 font-semibold text-xs rounded-lg hover:bg-red-200 transition"
          >
            Still Learning
          </button>

          <button
            onClick={() => markCard(true)}
            className="px-4 py-2 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold text-xs rounded-lg hover:bg-emerald-200 transition"
          >
            Got It!
          </button>

          <button
            onClick={nextCard}
            className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition text-slate-700 dark:text-slate-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Add New Flashcard Box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-600" /> Add New Card to Deck
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input
            type="text"
            placeholder="Front (Question / Term)"
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            className="text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3.5 py-2 text-slate-900 dark:text-slate-100"
          />
          <input
            type="text"
            placeholder="Back (Answer / Definition)"
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            className="text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3.5 py-2 text-slate-900 dark:text-slate-100"
          />
        </div>
        <button
          onClick={addCard}
          disabled={!newQuestion.trim() || !newAnswer.trim()}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-xs rounded-lg transition"
        >
          Add Flashcard
        </button>
      </div>
    </div>
  );
};
