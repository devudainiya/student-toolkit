import React, { useState } from 'react';
import { HelpCircle, Shuffle, Sparkles, Plus } from 'lucide-react';

export const RandomQuestionPickerComponent: React.FC = () => {
  const [questions, setQuestions] = useState<string[]>([
    'Explain the difference between process and thread in Operating Systems.',
    'What is a binary search tree and what is its average search complexity?',
    'Describe the OSI model layers and their primary responsibilities.',
    'What is Normalization in SQL databases and why is 3NF important?',
    'Explain how garbage collection works in modern runtime environments.',
  ]);

  const [currentQuestion, setCurrentQuestion] = useState<string | null>(questions[0]);
  const [newQuestion, setNewQuestion] = useState<string>('');

  const pickRandom = () => {
    if (questions.length === 0) return;
    const idx = Math.floor(Math.random() * questions.length);
    setCurrentQuestion(questions[idx]);
  };

  const addQuestion = () => {
    if (!newQuestion.trim()) return;
    setQuestions((prev) => [...prev, newQuestion]);
    setNewQuestion('');
  };

  return (
    <div className="space-y-6">
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-6">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500 pb-3 border-b border-slate-100 dark:border-slate-800">
          <span className="flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-indigo-600" /> Question Pool: {questions.length} Concepts
          </span>
          <span>Oral Exam & Revision Practice</span>
        </div>

        {/* Selected Display */}
        <div className="p-8 rounded-3xl bg-linear-to-br from-indigo-900 to-slate-900 text-slate-100 space-y-2 shadow-xl">
          <span className="text-[10px] font-extrabold uppercase font-mono bg-indigo-500 text-white px-3 py-1 rounded-full inline-block">
            RANDOM CONCEPT PICKED
          </span>
          <p className="text-xl font-bold leading-relaxed pt-2">
            "{currentQuestion || 'Click the button below to pick a random revision question!'}"
          </p>
        </div>

        <button
          onClick={pickRandom}
          className="px-8 py-3.5 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 transition font-black text-sm shadow-lg flex items-center justify-center gap-2 mx-auto"
        >
          <Shuffle className="w-5 h-5" /> Pick Next Random Question
        </button>

        {/* Question Bank Add */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Add new question to pool..."
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
          />
          <button
            onClick={addQuestion}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-bold flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>
    </div>
  );
};
