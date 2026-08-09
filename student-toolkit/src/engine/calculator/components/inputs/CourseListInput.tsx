import React from 'react';
import { Plus, Trash2, HelpCircle } from 'lucide-react';
import { InputFieldConfig } from '../../types';

export interface CourseItem {
  id: string;
  name: string;
  gradePoint: number;
  credits: number;
}

interface CourseListInputProps {
  config: InputFieldConfig;
  value: CourseItem[];
  onChange: (val: CourseItem[]) => void;
  error?: string | null;
}

const GRADE_OPTIONS = [
  { label: 'A+ / O (10.0)', value: 10 },
  { label: 'A (9.0)', value: 9 },
  { label: 'B+ (8.0)', value: 8 },
  { label: 'B (7.0)', value: 7 },
  { label: 'C+ (6.0)', value: 6 },
  { label: 'C (5.0)', value: 5 },
  { label: 'D (4.0)', value: 4 },
  { label: 'F (0.0)', value: 0 },
];

export const CourseListInput: React.FC<CourseListInputProps> = ({
  config,
  value = [],
  onChange,
  error,
}) => {
  const addCourse = () => {
    const newCourse: CourseItem = {
      id: Math.random().toString(36).substring(2, 9),
      name: `Course ${value.length + 1}`,
      gradePoint: 10,
      credits: 3,
    };
    onChange([...value, newCourse]);
  };

  const removeCourse = (id: string) => {
    if (value.length <= 1) return; // Keep at least one
    onChange(value.filter((c) => c.id !== id));
  };

  const updateCourse = (id: string, field: keyof CourseItem, newVal: any) => {
    onChange(
      value.map((c) => (c.id === id ? { ...c, [field]: newVal } : c))
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
          {config.label}
          {config.tooltip && (
            <span className="group relative inline-block cursor-help">
              <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300" />
              <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block w-48 p-2 bg-slate-900 text-white text-[11px] font-normal rounded-lg shadow-xl z-20">
                {config.tooltip}
              </span>
            </span>
          )}
        </label>
        <button
          type="button"
          onClick={addCourse}
          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 bg-blue-50 dark:bg-blue-950/80 px-3 py-1.5 rounded-xl border border-blue-100 dark:border-blue-900/60 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Course
        </button>
      </div>

      <div className="space-y-2">
        {value.map((course, index) => (
          <div
            key={course.id}
            className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-slate-200/80 dark:border-slate-800 grid grid-cols-12 gap-2 items-center"
          >
            {/* Course Name */}
            <div className="col-span-12 sm:col-span-5">
              <input
                type="text"
                value={course.name}
                onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                placeholder={`Course ${index + 1}`}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs font-semibold py-2 px-3 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Grade Selection */}
            <div className="col-span-6 sm:col-span-4">
              <select
                value={course.gradePoint}
                onChange={(e) => updateCourse(course.id, 'gradePoint', parseFloat(e.target.value))}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs font-semibold py-2 px-2.5 focus:outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer"
              >
                {GRADE_OPTIONS.map((g) => (
                  <option key={g.label} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Credit Hours */}
            <div className="col-span-4 sm:col-span-2">
              <input
                type="number"
                min={1}
                max={12}
                value={course.credits}
                onChange={(e) => updateCourse(course.id, 'credits', parseFloat(e.target.value) || 1)}
                placeholder="Credits"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-xs font-semibold py-2 px-2.5 text-center focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Remove */}
            <div className="col-span-2 sm:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={() => removeCourse(course.id)}
                disabled={value.length <= 1}
                className="p-1.5 text-slate-400 hover:text-rose-500 disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer transition"
                title="Remove course"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {error && <p className="text-[11px] font-semibold text-rose-500 mt-1">{error}</p>}
    </div>
  );
};
