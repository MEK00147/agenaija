import React from 'react';
import { Hourglass } from 'lucide-react';

export const WaitingState: React.FC = () => {
  return (
    <div
      id="waiting-state-view"
      className="w-full max-w-xl mx-auto py-12 px-4 flex flex-col items-center justify-center text-center animate-in fade-in duration-300"
    >
      <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-center text-indigo-500 dark:text-indigo-400 mb-6 shadow-inner">
        <Hourglass className="w-8 h-8 stroke-[1.5]" />
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-200">
        Waiting for input
      </h3>

      <p className="mt-2 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
        Enter your birth date above to reveal a detailed breakdown of your age in years, months,
        days, and more.
      </p>
    </div>
  );
};
