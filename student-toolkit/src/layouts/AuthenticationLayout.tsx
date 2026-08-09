import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Shield, Lock, ArrowLeft } from 'lucide-react';

export interface AuthenticationLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export const AuthenticationLayout: React.FC<AuthenticationLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-900 text-white relative overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header */}
      <header className="max-w-7xl w-full mx-auto p-6 flex items-center justify-between z-10">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-lg tracking-tight">
            Student<span className="text-blue-400">Toolkit</span>
          </span>
        </Link>

        <Link
          to="/"
          className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </header>

      {/* Centered Glass Auth Box */}
      <main className="flex-1 flex items-center justify-center p-4 z-10">
        <div className="max-w-md w-full bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-black tracking-tight text-white">{title}</h1>
            <p className="text-xs text-slate-400 leading-relaxed">{subtitle}</p>
          </div>

          {children}

          <div className="pt-4 border-t border-slate-700/60 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>256-Bit SSL Client-Side Privacy Protection</span>
          </div>
        </div>
      </main>

      {/* Footer Copyright */}
      <footer className="p-6 text-center text-xs text-slate-500 z-10">
        &copy; {new Date().getFullYear()} StudentToolkit SaaS Platform. All rights reserved.
      </footer>
    </div>
  );
};
