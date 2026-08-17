import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer
      id="main-footer"
      className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090d16] py-10 px-4 sm:px-6 transition-colors"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-black text-xs shadow-sm">
            ₦
          </div>
          <span className="font-extrabold text-xl tracking-tight text-indigo-700 dark:text-indigo-400">
            AgeNaija
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
          Know your age. Down to the day.
        </p>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
          <a
            href="#calculator"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Calculator
          </a>
          <a
            href="#time-machine"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Age on Any Date
          </a>
          <a
            href="#milestones"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Milestones
          </a>
          <a
            href="#how-it-works"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            How it Works
          </a>
          <a
            href="#privacy"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Privacy
          </a>
          <a
            href="#faq"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            FAQ
          </a>
        </div>

        {/* Disclaimer */}
        <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed pt-2">
          AgeNaija is an independent software project for educational and informational purposes. It is not an official government age-verification service.
        </p>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 w-full flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
          <p>© 2026 AgeNaija. All rights reserved.</p>
          <p className="font-medium text-slate-700 dark:text-slate-300">
            For educational & calculation utility.
          </p>
        </div>
      </div>
    </footer>
  );
};
