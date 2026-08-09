import React, { useState } from 'react';
import { Plus, Trash2, Download, RotateCcw, Award, Target, Calculator } from 'lucide-react';
import { trackToolUse } from '../../../../lib/analytics';

interface Course {
  id: string;
  name: string;
  grade: string;
  credits: number;
  isHonors?: boolean;
}

const GRADE_POINTS: Record<string, number> = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'F': 0.0
};

export const GpaCalculatorComponent: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: 'Calculus I', grade: 'A', credits: 4 },
    { id: '2', name: 'Intro to Psychology', grade: 'A-', credits: 3 },
    { id: '3', name: 'English Literature', grade: 'B+', credits: 3 },
    { id: '4', name: 'Computer Science 101', grade: 'A', credits: 4 },
  ]);

  const [currentCredits, setCurrentCredits] = useState<number>(30);
  const [currentGpa, setCurrentGpa] = useState<number>(3.6);
  const [targetGpa, setTargetGpa] = useState<number>(3.8);
  const [futureCredits, setFutureCredits] = useState<number>(15);

  const addCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      name: `Course ${courses.length + 1}`,
      grade: 'A',
      credits: 3,
    };
    setCourses([...courses, newCourse]);
    trackToolUse('gpa-calculator', 'add_course');
  };

  const removeCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  const updateCourse = (id: string, field: keyof Course, value: unknown) => {
    setCourses(courses.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const resetAll = () => {
    setCourses([
      { id: '1', name: 'Course 1', grade: 'A', credits: 3 },
      { id: '2', name: 'Course 2', grade: 'B', credits: 3 },
    ]);
  };

  // Calculations
  const totalTermCredits = courses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0);
  const totalTermPoints = courses.reduce((sum, c) => {
    const pts = (GRADE_POINTS[c.grade] || 0) + (c.isHonors ? 0.5 : 0);
    return sum + (pts * (Number(c.credits) || 0));
  }, 0);

  const termGpa = totalTermCredits > 0 ? (totalTermPoints / totalTermCredits) : 0;

  // Cumulative GPA
  const cumulativeCredits = currentCredits + totalTermCredits;
  const cumulativePoints = (currentCredits * currentGpa) + totalTermPoints;
  const cumulativeGpa = cumulativeCredits > 0 ? (cumulativePoints / cumulativeCredits) : 0;

  // Required GPA for target
  const requiredTotalPoints = (currentCredits + futureCredits) * targetGpa;
  const requiredFuturePoints = requiredTotalPoints - (currentCredits * currentGpa);
  const requiredFutureGpa = futureCredits > 0 ? (requiredFuturePoints / futureCredits) : 0;

  return (
    <div className="space-y-8">
      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400">
            <span className="text-sm font-semibold tracking-wide uppercase">Term GPA</span>
            <Calculator className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-900 dark:text-emerald-100 mt-2">
            {termGpa.toFixed(2)}
          </div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
            Based on {totalTermCredits} credits this semester
          </p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-blue-700 dark:text-blue-400">
            <span className="text-sm font-semibold tracking-wide uppercase">Cumulative GPA</span>
            <Award className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-blue-900 dark:text-blue-100 mt-2">
            {cumulativeGpa.toFixed(2)}
          </div>
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
            Total {cumulativeCredits} overall credit hours
          </p>
        </div>

        <div className="bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-purple-700 dark:text-purple-400">
            <span className="text-sm font-semibold tracking-wide uppercase">Required Target GPA</span>
            <Target className="w-5 h-5" />
          </div>
          <div className="text-3xl font-extrabold text-purple-900 dark:text-purple-100 mt-2">
            {requiredFutureGpa > 4.0 ? 'Unreachable (>4.0)' : requiredFutureGpa < 0 ? '0.00 (Achieved)' : requiredFutureGpa.toFixed(2)}
          </div>
          <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">
            Grade needed over next {futureCredits} credits
          </p>
        </div>
      </div>

      {/* Course Entry Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Semester Courses
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              onClick={addCourse}
              className="inline-flex items-center gap-1 text-xs font-medium px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" /> Add Course
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {courses.map((course, idx) => (
            <div
              key={course.id}
              className="flex flex-col sm:flex-row items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700/60"
            >
              <span className="text-xs font-semibold text-slate-400 w-6 text-center">{idx + 1}.</span>
              <input
                type="text"
                value={course.name}
                onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                placeholder="Course Name"
                className="flex-1 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-1.5 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
              />

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={course.grade}
                  onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                  className="text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-1.5 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                >
                  {Object.keys(GRADE_POINTS).map(g => (
                    <option key={g} value={g}>{g} ({GRADE_POINTS[g].toFixed(1)})</option>
                  ))}
                </select>

                <input
                  type="number"
                  min="1"
                  max="12"
                  value={course.credits}
                  onChange={(e) => updateCourse(course.id, 'credits', Math.max(1, Number(e.target.value)))}
                  className="w-20 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-1.5 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  placeholder="Credits"
                />

                <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={course.isHonors || false}
                    onChange={(e) => updateCourse(course.id, 'isHonors', e.target.checked)}
                    className="rounded-xs text-emerald-600 focus:ring-emerald-500"
                  />
                  Honors (+0.5)
                </label>

                <button
                  onClick={() => removeCourse(course.id)}
                  disabled={courses.length <= 1}
                  className="p-1.5 text-slate-400 hover:text-red-500 disabled:opacity-30 transition"
                  title="Remove Course"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Target GPA Planner */}
      <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
          <Target className="w-4 h-4 text-purple-600" /> Target GPA Planner
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Current Prior Credits
            </label>
            <input
              type="number"
              value={currentCredits}
              onChange={(e) => setCurrentCredits(Number(e.target.value))}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Current Prior GPA
            </label>
            <input
              type="number"
              step="0.01"
              value={currentGpa}
              onChange={(e) => setCurrentGpa(Number(e.target.value))}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Target Overall GPA
            </label>
            <input
              type="number"
              step="0.01"
              value={targetGpa}
              onChange={(e) => setTargetGpa(Number(e.target.value))}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
              Upcoming Credits
            </label>
            <input
              type="number"
              value={futureCredits}
              onChange={(e) => setFutureCredits(Number(e.target.value))}
              className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
