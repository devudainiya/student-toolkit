import React from 'react';
import { Wrench, Shield, Clock, GraduationCap } from 'lucide-react';

export const MaintenancePage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-16 px-4 bg-slate-900 text-white">
      <div className="max-w-lg w-full text-center space-y-6">
        
        <div className="w-16 h-16 rounded-3xl bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center mx-auto">
          <Wrench className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            <Clock className="w-3.5 h-3.5" /> Scheduled System Upgrade
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            StudentToolkit Maintenance Mode
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed max-w-md mx-auto">
            We are performing essential database indexing and adding 50+ new programmatic tools. We expect to be back online in under 15 minutes.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-xs text-slate-300 space-y-2 text-left">
          <div className="font-bold text-white flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-emerald-400" /> Need urgent calculations?
          </div>
          <p className="text-slate-400 leading-snug">
            All previously opened client-side tools (GPA calculators, PDF mergers, word counters) continue working offline in your browser session.
          </p>
        </div>

      </div>
    </div>
  );
};
