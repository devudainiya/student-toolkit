import React, { useState } from 'react';
import { Calculator, X, Delete, RotateCcw } from 'lucide-react';

export interface ScientificCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScientificCalculatorModal: React.FC<ScientificCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [display, setDisplay] = useState<string>('0');
  const [memory, setMemory] = useState<number>(0);

  if (!isOpen) return null;

  const handleInput = (val: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(val);
    } else {
      setDisplay(display + val);
    }
  };

  const handleClear = () => setDisplay('0');

  const handleCalculate = () => {
    try {
      // Clean up math operators
      let expr = display.replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'Math.PI').replace(/e/g, 'Math.E');
      // Replace sqrt, sin, cos, tan
      expr = expr.replace(/sin\(/g, 'Math.sin(')
                 .replace(/cos\(/g, 'Math.cos(')
                 .replace(/tan\(/g, 'Math.tan(')
                 .replace(/sqrt\(/g, 'Math.sqrt(')
                 .replace(/log\(/g, 'Math.log10(');
      // Evaluate expression securely
      const result = Function(`"use strict"; return (${expr})`)();
      setDisplay(String(Number(result.toFixed(6))));
    } catch (e) {
      setDisplay('Error');
    }
  };

  const handleBackspace = () => {
    if (display.length <= 1 || display === 'Error') {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" />
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">
              Scientific Calculator
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-xl text-slate-400 hover:text-slate-600 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Display */}
        <div className="bg-slate-900 p-4 rounded-2xl text-right font-mono text-2xl text-emerald-400 tracking-wider overflow-x-auto">
          {display}
        </div>

        {/* Grid Buttons */}
        <div className="grid grid-cols-4 gap-2 text-xs font-bold">
          {['sin(', 'cos(', 'tan(', 'sqrt('].map((fn) => (
            <button
              key={fn}
              onClick={() => handleInput(fn)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
            >
              {fn.replace('(', '')}
            </button>
          ))}

          {['log(', 'π', 'e', '^'].map((symbol) => (
            <button
              key={symbol}
              onClick={() => (symbol === '^' ? handleInput('**') : handleInput(symbol))}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition"
            >
              {symbol}
            </button>
          ))}

          <button onClick={handleClear} className="p-2.5 rounded-xl bg-rose-100 text-rose-700 font-extrabold hover:bg-rose-200 transition">
            AC
          </button>
          <button onClick={handleBackspace} className="p-2.5 rounded-xl bg-amber-100 text-amber-700 font-extrabold hover:bg-amber-200 transition flex items-center justify-center">
            <Delete className="w-4 h-4" />
          </button>
          <button onClick={() => handleInput('(')} className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            (
          </button>
          <button onClick={() => handleInput(')')} className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            )
          </button>

          {['7', '8', '9', '÷'].map((btn) => (
            <button
              key={btn}
              onClick={() => handleInput(btn)}
              className={`p-3 rounded-xl transition ${btn === '÷' ? 'bg-blue-100 text-blue-700 font-black' : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100'}`}
            >
              {btn}
            </button>
          ))}

          {['4', '5', '6', '×'].map((btn) => (
            <button
              key={btn}
              onClick={() => handleInput(btn)}
              className={`p-3 rounded-xl transition ${btn === '×' ? 'bg-blue-100 text-blue-700 font-black' : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100'}`}
            >
              {btn}
            </button>
          ))}

          {['1', '2', '3', '-'].map((btn) => (
            <button
              key={btn}
              onClick={() => handleInput(btn)}
              className={`p-3 rounded-xl transition ${btn === '-' ? 'bg-blue-100 text-blue-700 font-black' : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100'}`}
            >
              {btn}
            </button>
          ))}

          {['0', '.', '=', '+'].map((btn) => (
            <button
              key={btn}
              onClick={() => (btn === '=' ? handleCalculate() : handleInput(btn))}
              className={`p-3 rounded-xl transition ${
                btn === '=' ? 'bg-emerald-600 text-white font-extrabold col-span-2' : btn === '+' ? 'bg-blue-100 text-blue-700 font-black' : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
              }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
