import React, { useState } from 'react';
import { CourseGradeInput } from '../../engine/study/types';
import { Plus, Trash2, Calculator, Download, Printer, RefreshCw } from 'lucide-react';
import { ScientificCalculatorModal } from './ScientificCalculatorModal';

export const CgpaCalculatorComponent: React.FC = () => {
  const [courses, setCourses] = useState<CourseGradeInput[]>([
    { id: '1', courseName: 'Data Structures & Algorithms', credits: 4, gradePoint: 4.0, letterGrade: 'A' },
    { id: '2', courseName: 'Calculus & Linear Algebra', credits: 4, gradePoint: 3.7, letterGrade: 'A-' },
    { id: '3', courseName: 'Database Management Systems', credits: 3, gradePoint: 3.3, letterGrade: 'B+' },
    { id: '4', courseName: 'Technical Writing', credits: 2, gradePoint: 4.0, letterGrade: 'A' },
  ]);

  const [calcCalcOpen, setCalcOpen] = useState<boolean>(false);

  // Percentage conversion state
  const [percentageInput, setPercentageInput] = useState<string>('85');
  const [cgpaFormula, setCgpaFormula] = useState<string>('9.5'); // Common Indian scale factor or 10-point scale

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: Date.now().toString(), courseName: `Course ${prev.length + 1}`, credits: 3, gradePoint: 4.0, letterGrade: 'A' },
    ]);
  };

  const removeCourse = (id: string) => {
    if (courses.length <= 1) return;
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCourse = (id: string, field: keyof CourseGradeInput, value: any) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          return { ...c, [field]: value };
        }
        return c;
      })
    );
  };

  // Calculations
  const totalCredits = courses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
  const totalGradePoints = courses.reduce((sum, c) => sum + (Number(c.credits) || 0) * (Number(c.gradePoint) || 0), 0);
  const cgpaResult = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';

  // Percentage from CGPA (Common formulas: CGPA * 9.5 or CGPA * 10)
  const equivalentPercentage = (Number(cgpaResult) * Number(cgpaFormula)).toFixed(1);

  // Direct Percentage to CGPA conversion calculation
  const percentageToCgpaResult = (Number(percentageInput) / Number(cgpaFormula)).toFixed(2);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <ScientificCalculatorModal isOpen={calcCalcOpen} onClose={() => setCalcOpen(false)} />

      {/* Main Workspace Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-600" /> College Cumulative CGPA Calculator
            </h2>
            <p className="text-xs text-slate-500">Add semester courses, credit weights, and grade points.</p>
          </div>

          <button
            onClick={() => setCalcOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 hover:text-blue-600 transition text-xs font-bold flex items-center gap-1.5"
          >
            <Calculator className="w-4 h-4" /> Open Scientific Calculator
          </button>
        </div>

        {/* Course Rows */}
        <div className="space-y-3">
          <div className="grid grid-cols-12 gap-2 text-[11px] font-extrabold text-slate-400 uppercase px-2">
            <span className="col-span-5">Course Title</span>
            <span className="col-span-3">Credits</span>
            <span className="col-span-3">Grade Point (4.0 or 10.0)</span>
            <span className="col-span-1 text-center">Action</span>
          </div>

          {courses.map((course) => (
            <div key={course.id} className="grid grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-slate-950 p-2.5 rounded-2xl border border-slate-200/80 dark:border-slate-800">
              <input
                type="text"
                value={course.courseName}
                onChange={(e) => updateCourse(course.id, 'courseName', e.target.value)}
                placeholder="Course Name"
                className="col-span-5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              />
              <input
                type="number"
                min="1"
                max="10"
                value={course.credits}
                onChange={(e) => updateCourse(course.id, 'credits', Number(e.target.value))}
                className="col-span-3 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              />
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={course.gradePoint}
                onChange={(e) => updateCourse(course.id, 'gradePoint', Number(e.target.value))}
                className="col-span-3 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              />
              <button
                onClick={() => removeCourse(course.id)}
                className="col-span-1 p-1.5 rounded-xl text-slate-400 hover:text-rose-600 transition flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          <button
            onClick={addCourse}
            className="w-full py-2.5 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition text-xs font-bold flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4 text-blue-600" /> Add Additional Course
          </button>
        </div>

        {/* CGPA Summary Banner */}
        <div className="p-6 rounded-3xl bg-linear-to-r from-blue-600 to-indigo-600 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-blue-500/20">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-wider opacity-80 block">Calculated CGPA Score</span>
            <div className="text-4xl font-black">{cgpaResult}</div>
            <span className="text-xs opacity-90">Total Credits: {totalCredits} | Equivalent Percentage: ~{equivalentPercentage}%</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 transition text-xs font-bold flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Print Transcript Summary
            </button>
          </div>
        </div>
      </div>

      {/* Percentage to CGPA Quick Converter */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <RefreshCw className="w-5 h-5 text-indigo-600" /> Percentage to CGPA Instant Converter
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Enter Percentage (%):</label>
            <input
              type="number"
              value={percentageInput}
              onChange={(e) => setPercentageInput(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-bold text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Scale Multiplier (e.g., 9.5 or 10):</label>
            <select
              value={cgpaFormula}
              onChange={(e) => setCgpaFormula(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-bold text-sm"
            >
              <option value="9.5">CBSE / Indian Scale (Divide by 9.5)</option>
              <option value="10.0">10-Point Scale (Divide by 10.0)</option>
              <option value="25.0">US 4.0 GPA Scale (Divide by 25)</option>
            </select>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/40 text-center space-y-0.5">
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase block">Equivalent CGPA</span>
            <span className="text-2xl font-black text-indigo-900 dark:text-indigo-200">{percentageToCgpaResult}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
