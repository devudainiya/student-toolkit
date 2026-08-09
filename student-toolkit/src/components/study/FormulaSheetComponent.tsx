import React, { useState } from 'react';
import { StemFormula } from '../../engine/study/types';
import { BookOpen, Search, Calculator, Check, ExternalLink } from 'lucide-react';

export const FormulaSheetComponent: React.FC = () => {
  const formulas: StemFormula[] = [
    {
      id: '1',
      category: 'Physics',
      name: 'Einstein Energy-Mass Equivalence',
      formula: 'E = m · c²',
      variables: [
        { symbol: 'm', label: 'Mass (kg)', unit: 'kg' },
        { symbol: 'c', label: 'Speed of Light (m/s)', unit: 'm/s' },
      ],
      calculate: (inputs) => (inputs.m || 0) * Math.pow(inputs.c || 299792458, 2),
      notes: 'c ≈ 2.998 × 10⁸ m/s in vacuum.',
    },
    {
      id: '2',
      category: 'Physics',
      name: 'Newton Second Law of Motion',
      formula: 'F = m · a',
      variables: [
        { symbol: 'm', label: 'Mass (kg)', unit: 'kg' },
        { symbol: 'a', label: 'Acceleration (m/s²)', unit: 'm/s²' },
      ],
      calculate: (inputs) => (inputs.m || 0) * (inputs.a || 0),
    },
    {
      id: '3',
      category: 'Mathematics',
      name: 'Quadratic Formula Roots',
      formula: 'x = (-b ± √(b² - 4ac)) / (2a)',
      variables: [
        { symbol: 'a', label: 'Coefficient a', unit: '' },
        { symbol: 'b', label: 'Coefficient b', unit: '' },
        { symbol: 'c', label: 'Constant c', unit: '' },
      ],
      calculate: (inputs) => {
        const a = inputs.a || 1;
        const b = inputs.b || 0;
        const c = inputs.c || 0;
        const disc = b * b - 4 * a * c;
        return disc >= 0 ? (-b + Math.sqrt(disc)) / (2 * a) : NaN;
      },
      notes: 'Returns primary real root x₁.',
    },
    {
      id: '4',
      category: 'Chemistry',
      name: 'Ideal Gas Law',
      formula: 'P = (n · R · T) / V',
      variables: [
        { symbol: 'n', label: 'Moles (mol)', unit: 'mol' },
        { symbol: 'T', label: 'Temperature (K)', unit: 'K' },
        { symbol: 'V', label: 'Volume (L)', unit: 'L' },
        { symbol: 'R', label: 'Gas Constant (8.314 J/mol·K)', unit: 'J/mol·K' },
      ],
      calculate: (inputs) => ((inputs.n || 0) * (inputs.R || 8.314) * (inputs.T || 0)) / (inputs.V || 1),
    },
  ];

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [inputs, setInputs] = useState<Record<string, number>>({ m: 1, c: 299792458, a: 9.8, b: -5, n: 1, T: 300, V: 22.4, R: 8.314 });

  const filtered = formulas.filter((f) => {
    const matchesCat = selectedCategory === 'All' || f.category === selectedCategory;
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.formula.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleInputChange = (sym: string, val: number) => {
    setInputs((prev) => ({ ...prev, [sym]: val }));
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" /> STEM Formula Library & Interactive Cheat Sheet
            </h2>
            <p className="text-xs text-slate-500">Interactive physics, chemistry, calculus, and engineering equations.</p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search formulas..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto text-xs font-bold">
          {['All', 'Physics', 'Mathematics', 'Chemistry'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl transition ${
                selectedCategory === cat ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Formulas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((f) => {
            const calculatedValue = f.calculate ? f.calculate(inputs) : null;
            return (
              <div key={f.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase font-mono px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-600">
                    {f.category}
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{f.name}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 text-emerald-400 font-mono text-center font-bold text-base tracking-wider">
                  {f.formula}
                </div>

                {/* Variable Inputs */}
                <div className="space-y-1.5">
                  {f.variables.map((v) => (
                    <div key={v.symbol} className="flex items-center justify-between text-xs">
                      <span className="text-slate-600 dark:text-slate-400 font-semibold">{v.label}:</span>
                      <input
                        type="number"
                        value={inputs[v.symbol] ?? ''}
                        onChange={(e) => handleInputChange(v.symbol, Number(e.target.value))}
                        className="w-28 px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-right font-mono font-bold"
                      />
                    </div>
                  ))}
                </div>

                {calculatedValue !== null && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
                    <span>Calculated Output:</span>
                    <span className="font-mono text-sm">{isNaN(calculatedValue) ? 'N/A' : calculatedValue.toLocaleString()}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
