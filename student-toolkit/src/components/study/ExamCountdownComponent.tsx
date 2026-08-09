import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Plus, Trash2, Bell } from 'lucide-react';

interface ExamItem {
  id: string;
  subject: string;
  examDate: string;
}

export const ExamCountdownComponent: React.FC = () => {
  const [exams, setExams] = useState<ExamItem[]>([
    { id: '1', subject: 'Data Structures Final Exam', examDate: '2026-08-20' },
    { id: '2', subject: 'Calculus Midterm Assessment', examDate: '2026-08-25' },
    { id: '3', subject: 'Physics Lab Viva', examDate: '2026-09-01' },
  ]);

  const [newSubject, setNewSubject] = useState('');
  const [newDate, setNewDate] = useState('');

  const addExam = () => {
    if (!newSubject.trim() || !newDate) return;
    setExams((prev) => [...prev, { id: Date.now().toString(), subject: newSubject, examDate: newDate }]);
    setNewSubject('');
    setNewDate('');
  };

  const deleteExam = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
  };

  const calculateDaysLeft = (targetDateStr: string) => {
    const now = new Date().getTime();
    const target = new Date(targetDateStr).getTime();
    const diff = target - now;
    if (diff <= 0) return 0;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" /> Exam Countdown & Milestone Tracker
          </h2>
          <p className="text-xs text-slate-500">Track remaining days until midterms, finals, and project submissions.</p>
        </div>

        {/* Add Exam Form */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            placeholder="Exam / Project Title"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
          />
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold"
          />
          <button
            onClick={addExam}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Exam
          </button>
        </div>

        {/* Exams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {exams.map((exam) => {
            const daysLeft = calculateDaysLeft(exam.examDate);
            return (
              <div key={exam.id} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3 relative group">
                <button
                  onClick={() => deleteExam(exam.id)}
                  className="absolute top-3 right-3 text-slate-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <Calendar className="w-4 h-4 text-blue-500" /> {exam.examDate}
                </div>

                <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{exam.subject}</h4>

                <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/40 text-center">
                  <span className="text-3xl font-black text-blue-600 dark:text-blue-400 block">{daysLeft}</span>
                  <span className="text-[10px] font-bold uppercase text-blue-600/80 tracking-widest">Days Remaining</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
