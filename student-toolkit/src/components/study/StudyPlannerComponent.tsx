import React, { useState, useEffect } from 'react';
import { StudyTask } from '../../engine/study/types';
import { Calendar, Plus, CheckCircle, Trash2, Sparkles, Clock, Download, Printer } from 'lucide-react';

export const StudyPlannerComponent: React.FC = () => {
  const [tasks, setTasks] = useState<StudyTask[]>([
    { id: '1', subject: 'Computer Science', topic: 'Algorithm Complexity & Big O Notation', durationMinutes: 45, completed: false, dueDate: 'Today', priority: 'high' },
    { id: '2', subject: 'Mathematics', topic: 'Partial Derivatives & Matrix Transformations', durationMinutes: 60, completed: true, dueDate: 'Tomorrow', priority: 'medium' },
    { id: '3', subject: 'Physics', topic: 'Electromagnetism & Faraday Law', durationMinutes: 30, completed: false, dueDate: 'In 2 days', priority: 'low' },
  ]);

  const [newSubject, setNewSubject] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newDuration, setNewDuration] = useState(45);
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const addTask = () => {
    if (!newSubject.trim() || !newTopic.trim()) return;
    const newTask: StudyTask = {
      id: Date.now().toString(),
      subject: newSubject,
      topic: newTopic,
      durationMinutes: newDuration,
      completed: false,
      dueDate: 'Today',
      priority: newPriority,
    };
    setTasks((prev) => [...prev, newTask]);
    setNewSubject('');
    setNewTopic('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const totalStudyMinutes = tasks.reduce((sum, t) => sum + t.durationMinutes, 0);
  const completedCount = tasks.filter((t) => t.completed).length;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" /> Interactive Study Planner & Revision Schedule
            </h2>
            <p className="text-xs text-slate-500">Plan daily revision blocks, track priorities, and monitor study completion.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition text-xs font-bold flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Print Timetable
            </button>
          </div>
        </div>

        {/* Add Task Input Form */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Add New Study Block:</span>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input
              type="text"
              placeholder="Subject (e.g. Organic Chem)"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            />
            <input
              type="text"
              placeholder="Topic / Chapter"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            />
            <select
              value={newDuration}
              onChange={(e) => setNewDuration(Number(e.target.value))}
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              <option value={15}>15 Minutes (Quick Review)</option>
              <option value={30}>30 Minutes</option>
              <option value={45}>45 Minutes (Standard)</option>
              <option value={60}>60 Minutes (Deep Dive)</option>
            </select>
            <button
              onClick={addTask}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add to Schedule
            </button>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-2">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`p-3.5 rounded-2xl border transition flex items-center justify-between ${
                task.completed
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/60 dark:border-emerald-800/40 line-through opacity-75'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center border transition ${
                    task.completed ? 'bg-emerald-600 text-white border-emerald-600' : 'border-slate-300 dark:border-slate-700 hover:border-blue-500'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-xs text-slate-900 dark:text-slate-100">{task.subject}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md font-mono bg-slate-100 dark:bg-slate-800 text-slate-500">
                      {task.durationMinutes} mins
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{task.topic}</p>
                </div>
              </div>

              <button onClick={() => deleteTask(task.id)} className="p-1.5 text-slate-400 hover:text-rose-600 transition">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Planner Summary */}
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-between text-xs font-bold text-blue-900 dark:text-blue-200">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" /> Planned Focus Time: {totalStudyMinutes} minutes
          </span>
          <span>Completed: {completedCount} / {tasks.length} Study Blocks</span>
        </div>
      </div>
    </div>
  );
};
