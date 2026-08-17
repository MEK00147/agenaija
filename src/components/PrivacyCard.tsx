import React from 'react';
import { Lock, ShieldCheck, Check } from 'lucide-react';

export const PrivacyCard: React.FC = () => {
  return (
    <section
      id="privacy"
      className="bg-indigo-50/50 dark:bg-[#0e1628] rounded-3xl p-6 sm:p-8 text-center border border-indigo-100 dark:border-indigo-900/50 shadow-sm"
    >
      <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mx-auto mb-4">
        <Lock className="w-6 h-6 stroke-[2]" />
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
        Privacy First
      </h2>

      <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
        All calculations are performed locally in your browser. We do not store, log, or transmit your personal dates. No account or registration required.
      </p>

      <div className="mt-5 flex items-center justify-center flex-wrap gap-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
        <span className="flex items-center gap-1.5">
          <Check className="w-4 h-4 text-emerald-500" />
          No Server DOB Storage
        </span>
        <span className="flex items-center gap-1.5">
          <Check className="w-4 h-4 text-emerald-500" />
          100% Client-Side Engine
        </span>
        <span className="flex items-center gap-1.5">
          <Check className="w-4 h-4 text-emerald-500" />
          Zero Data Tracking
        </span>
      </div>
    </section>
  );
};
