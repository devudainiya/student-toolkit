import React, { useState } from 'react';
import { Calculator, RotateCcw, Copy, Check, History, Trash2 } from 'lucide-react';
import { analyticsRegistry } from '../../../../registry/AnalyticsRegistry';

export const ScientificCalculatorPage: React.FC = () => {
  const [display, setDisplay] = useState<string>('0');
  const [equation, setEquation] = useState<string>('');
  const [isRad, setIsRad] = useState<boolean>(false);
  const [memory, setMemory] = useState<number>(0);
  const [history, setHistory] = useState<Array<{ expr: string; result: string }>>([]);
  const [copied, setCopied] = useState<boolean>(false);

  const handleNum = (num: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay((prev) => prev + num);
    }
  };

  const handleOp = (op: string) => {
    setEquation(`${display} ${op} `);
    setDisplay('0');
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleScientific = (fn: string) => {
    try {
      const val = parseFloat(display);
      let res = 0;

      switch (fn) {
        case 'sin':
          res = isRad ? Math.sin(val) : Math.sin((val * Math.PI) / 180);
          break;
        case 'cos':
          res = isRad ? Math.cos(val) : Math.cos((val * Math.PI) / 180);
          break;
        case 'tan':
          res = isRad ? Math.tan(val) : Math.tan((val * Math.PI) / 180);
          break;
        case 'sqrt':
          res = Math.sqrt(val);
          break;
        case 'log':
          res = Math.log10(val);
          break;
        case 'ln':
          res = Math.log(val);
          break;
        case 'sq':
          res = Math.pow(val, 2);
          break;
        case 'inv':
          res = 1 / val;
          break;
        case 'pi':
          res = Math.PI;
          break;
        case 'e':
          res = Math.E;
          break;
        default:
          return;
      }

      const strRes = String(Number(res.toFixed(8)));
      setHistory((prev) => [{ expr: `${fn}(${display})`, result: strRes }, ...prev.slice(0, 9)]);
      setDisplay(strRes);
      analyticsRegistry.trackToolCalculation('scientific-calculator', 'calculators', fn);
    } catch {
      setDisplay('Error');
    }
  };

  const handleEquals = () => {
    const fullExpr = `${equation}${display}`.trim();
    const operationMatch = equation.match(/^\s*(-?(?:\d+(?:\.\d*)?|\.\d+))\s*([+*/-])\s*$/);

    // The keypad builds one binary operation at a time. Evaluate it directly
    // instead of using Function/eval, which production CSP correctly blocks.
    if (!operationMatch) {
      if (!equation.trim()) return;
      setEquation('');
      setDisplay('Error');
      return;
    }

    const left = Number(operationMatch[1]);
    const right = Number(display);
    const operator = operationMatch[2];
    let result: number;

    switch (operator) {
      case '+': result = left + right; break;
      case '-': result = left - right; break;
      case '*': result = left * right; break;
      case '/': result = right === 0 ? Number.NaN : left / right; break;
      default: result = Number.NaN;
    }

    if (!Number.isFinite(result)) {
      setEquation('');
      setDisplay('Error');
      return;
    }

    const strRes = String(Number(result.toFixed(8)));
    setHistory((prev) => [{ expr: fullExpr, result: strRes }, ...prev.slice(0, 9)]);
    setEquation('');
    setDisplay(strRes);
    analyticsRegistry.trackToolCalculation('scientific-calculator', 'calculators', 'equals');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(display);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Tool Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
              Scientific Calculator
            </h2>
            <p className="text-xs text-slate-500">
              High-accuracy academic calculation engine. Supports DEG/RAD modes.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsRad(!isRad)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
            isRad
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
          }`}
        >
          {isRad ? 'RADIAN' : 'DEGREE'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calculator Main Body */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
          {/* Display Screen */}
          <div className="p-4 rounded-2xl bg-slate-950 text-emerald-400 font-mono text-right space-y-1 shadow-inner relative group">
            <div className="text-xs text-slate-500 min-h-[1.25rem]">{equation}</div>
            <div className="text-3xl font-bold tracking-wider overflow-x-auto">{display}</div>

            <button
              onClick={handleCopy}
              className="absolute left-3 bottom-3 p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition opacity-0 group-hover:opacity-100"
              title="Copy Result"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Scientific Buttons Grid */}
          <div className="grid grid-cols-5 gap-2">
            {/* Row 1 */}
            <button onClick={() => handleScientific('sin')} className="btn-sci">sin</button>
            <button onClick={() => handleScientific('cos')} className="btn-sci">cos</button>
            <button onClick={() => handleScientific('tan')} className="btn-sci">tan</button>
            <button onClick={() => handleScientific('pi')} className="btn-sci">π</button>
            <button onClick={handleClear} className="btn-action bg-rose-500/20 text-rose-600 dark:text-rose-400">C</button>

            {/* Row 2 */}
            <button onClick={() => handleScientific('sqrt')} className="btn-sci">√x</button>
            <button onClick={() => handleScientific('sq')} className="btn-sci">x²</button>
            <button onClick={() => handleScientific('log')} className="btn-sci">log</button>
            <button onClick={() => handleScientific('ln')} className="btn-sci">ln</button>
            <button onClick={() => handleOp('/')} className="btn-op">÷</button>

            {/* Row 3 */}
            <button onClick={() => handleNum('7')} className="btn-num">7</button>
            <button onClick={() => handleNum('8')} className="btn-num">8</button>
            <button onClick={() => handleNum('9')} className="btn-num">9</button>
            <button onClick={() => handleScientific('inv')} className="btn-sci">1/x</button>
            <button onClick={() => handleOp('*')} className="btn-op">×</button>

            {/* Row 4 */}
            <button onClick={() => handleNum('4')} className="btn-num">4</button>
            <button onClick={() => handleNum('5')} className="btn-num">5</button>
            <button onClick={() => handleNum('6')} className="btn-num">6</button>
            <button onClick={() => handleScientific('e')} className="btn-sci">e</button>
            <button onClick={() => handleOp('-')} className="btn-op">-</button>

            {/* Row 5 */}
            <button onClick={() => handleNum('1')} className="btn-num">1</button>
            <button onClick={() => handleNum('2')} className="btn-num">2</button>
            <button onClick={() => handleNum('3')} className="btn-num">3</button>
            <button onClick={() => setDisplay((prev) => (prev.startsWith('-') ? prev.slice(1) : '-' + prev))} className="btn-sci">±</button>
            <button onClick={() => handleOp('+')} className="btn-op">+</button>

            {/* Row 6 */}
            <button onClick={() => handleNum('0')} className="btn-num col-span-2">0</button>
            <button onClick={() => handleNum('.')} className="btn-num">.</button>
            <button onClick={handleEquals} className="btn-op col-span-2 bg-blue-600 text-white font-black">=</button>
          </div>
        </div>

        {/* Calculation History Panel */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-extrabold flex items-center gap-2 text-slate-900 dark:text-slate-100">
                <History className="w-4 h-4 text-blue-500" /> Calculation Log
              </h3>
              {history.length > 0 && (
                <button
                  onClick={() => setHistory([])}
                  className="text-[10px] font-bold text-rose-500 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Clear
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 space-y-1">
                <p>No recent calculations.</p>
                <p className="text-[10px]">Results will automatically log here.</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setDisplay(item.result)}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer transition text-right group"
                  >
                    <div className="text-[10px] text-slate-400 font-mono">{item.expr}</div>
                    <div className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600">
                      = {item.result}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 text-[11px] text-slate-500 leading-relaxed">
            <span className="font-bold text-slate-700 dark:text-slate-300">Pro-tip:</span> Click any historical calculation above to load its result back onto your keypad screen.
          </div>
        </div>
      </div>

      <style>{`
        .btn-num {
          @apply py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 font-bold text-sm transition active:scale-95;
        }
        .btn-sci {
          @apply py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50 dark:hover:bg-blue-950/50 text-slate-700 dark:text-slate-300 font-semibold text-xs transition active:scale-95 border border-slate-200/50 dark:border-slate-800;
        }
        .btn-op {
          @apply py-3 rounded-2xl bg-blue-100 dark:bg-blue-950 hover:bg-blue-200 text-blue-700 dark:text-blue-300 font-black text-sm transition active:scale-95;
        }
        .btn-action {
          @apply py-3 rounded-2xl font-black text-sm transition active:scale-95;
        }
      `}</style>
    </div>
  );
};

export default ScientificCalculatorPage;
