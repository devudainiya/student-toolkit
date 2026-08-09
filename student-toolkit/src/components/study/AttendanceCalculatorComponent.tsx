import React, { useState } from 'react';
import { Calculator, AlertCircle, CheckCircle } from 'lucide-react';

export const AttendanceCalculatorComponent: React.FC = () => {
  const [attended, setAttended] = useState<number>(42);
  const [totalClasses, setTotalClasses] = useState<number>(50);
  const [targetPercentage, setTargetPercentage] = useState<number>(75);

  const currentPercentage = totalClasses > 0 ? (attended / totalClasses) * 100 : 0;

  // Calculate classes needed to reach target OR classes user can safely bunk
  let safeBunks = 0;
  let requiredClasses = 0;

  if (currentPercentage >= targetPercentage) {
    // How many classes can be missed: (attended / (total + x)) >= target/100  =>  x <= (100*attended - target*total) / target
    safeBunks = Math.floor((100 * attended - targetPercentage * totalClasses) / targetPercentage);
  } else {
    // How many classes must be attended: ((attended + y) / (total + y)) >= target/100 => y >= (target*total - 100*attended) / (100 - target)
    requiredClasses = Math.ceil((targetPercentage * totalClasses - 100 * attended) / (100 - targetPercentage));
  }

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" /> College Attendance & Bunk Calculator
          </h2>
          <p className="text-xs text-slate-500">Determine how many lectures you can safely bunk or must attend to meet mandatory attendance thresholds.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Attended Lectures:</label>
            <input
              type="number"
              min="0"
              value={attended}
              onChange={(e) => setAttended(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-bold text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Total Conducted Lectures:</label>
            <input
              type="number"
              min="1"
              value={totalClasses}
              onChange={(e) => setTotalClasses(Math.max(1, Number(e.target.value)))}
              className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-bold text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Target Attendance (%) :</label>
            <select
              value={targetPercentage}
              onChange={(e) => setTargetPercentage(Number(e.target.value))}
              className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-bold text-sm"
            >
              <option value={75}>75% (Standard University Limit)</option>
              <option value={80}>80% (Strict College Threshold)</option>
              <option value={85}>85% (High Requirement)</option>
              <option value={90}>90% (Distinction Criteria)</option>
            </select>
          </div>
        </div>

        {/* Current Status Box */}
        <div className="p-6 rounded-3xl bg-slate-900 text-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Current Attendance Percentage</span>
            <div className="text-4xl font-black text-emerald-400">{currentPercentage.toFixed(1)}%</div>
            <span className="text-xs text-slate-400">({attended} out of {totalClasses} classes attended)</span>
          </div>

          <div className="w-full sm:w-auto">
            {currentPercentage >= targetPercentage ? (
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-extrabold block text-sm">Safe Attendance Zone!</span>
                  <span>You can safely bunk <strong>{safeBunks}</strong> upcoming lecture(s) while remaining above {targetPercentage}%.</span>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-rose-400 shrink-0" />
                <div>
                  <span className="font-extrabold block text-sm">Shortage Warning!</span>
                  <span>You must attend the next <strong>{requiredClasses}</strong> consecutive lecture(s) to reach {targetPercentage}%.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
