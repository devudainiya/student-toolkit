import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck } from 'lucide-react';

export const NewsletterBox: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <div className="p-8 rounded-3xl bg-linear-to-br from-blue-600 via-indigo-700 to-slate-900 text-white shadow-xl space-y-4 relative overflow-hidden">
      <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="space-y-2 relative z-10">
        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/20 text-white backdrop-blur-xs">
          <Mail className="w-3 h-3" /> High-Yield Weekly Briefing
        </span>
        <h3 className="text-xl sm:text-2xl font-black tracking-tight">
          Join 45,000+ Students Getting High-A Grade Hacks
        </h3>
        <p className="text-xs text-blue-100 max-w-xl leading-relaxed">
          Receive curated active recall guides, AI prompt cheat sheets, and new interactive tool updates delivered straight to your inbox every Sunday.
        </p>
      </div>

      {subscribed ? (
        <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-md flex items-center gap-3 text-emerald-300 font-bold text-xs relative z-10">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
          <span>You are subscribed! Check your inbox for your free Study Prompt Cheat Sheet.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 relative z-10">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your student or university email..."
            className="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 flex-1"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-white text-blue-900 font-black rounded-2xl text-xs hover:bg-blue-50 transition shrink-0 shadow-lg"
          >
            Subscribe Free
          </button>
        </form>
      )}

      <div className="flex items-center gap-2 text-[10px] text-blue-200 relative z-10">
        <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
        <span>No spam. Unsubscribe at any time with 1 click.</span>
      </div>
    </div>
  );
};
