import React, { useState, useRef } from 'react';
import { Calendar, Lock, AlertCircle, Sparkles } from 'lucide-react';
import { DateParts } from '../types';
import { parseDateString, validateDateParts, formatDateDMY, formatDateISO, getTodayInLagos, compareDates } from '../utils/dateEngine';

interface HeroCalculatorProps {
  onCalculate: (birthDate: DateParts) => void;
  initialBirthDate?: DateParts | null;
}

export const HeroCalculator: React.FC<HeroCalculatorProps> = ({
  onCalculate,
  initialBirthDate,
}) => {
  const [inputValue, setInputValue] = useState<string>(
    initialBirthDate ? formatDateDMY(initialBirthDate) : ''
  );
  const [error, setError] = useState<string | null>(null);
  const nativeDateRef = useRef<HTMLInputElement>(null);

  // Auto-format DD/MM/YYYY while typing
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/[^\d]/g, '');
    if (raw.length > 8) raw = raw.slice(0, 8);

    let formatted = '';
    if (raw.length > 0) {
      formatted = raw.slice(0, 2);
      if (raw.length >= 3) {
        formatted += '/' + raw.slice(2, 4);
      }
      if (raw.length >= 5) {
        formatted += '/' + raw.slice(4, 8);
      }
    }

    setInputValue(formatted);
    if (error) setError(null);
  };

  const handleNativeDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isoVal = e.target.value; // YYYY-MM-DD
    if (!isoVal) return;
    const parts = parseDateString(isoVal);
    if (parts) {
      setInputValue(formatDateDMY(parts));
      setError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setError('Please enter your complete date of birth.');
      return;
    }

    const parts = parseDateString(inputValue);
    if (!parts) {
      setError('Please enter a valid date in DD/MM/YYYY format.');
      return;
    }

    const validation = validateDateParts(parts.day, parts.month, parts.year);
    if (!validation.isValid) {
      setError(validation.error || 'That date doesn’t exist. Please check your entry.');
      return;
    }

    const today = getTodayInLagos();
    if (compareDates(parts, today) > 0) {
      setError('Your date of birth cannot be in the future.');
      return;
    }

    setError(null);
    onCalculate(parts);
  };

  const handleQuickSelect = (d: number, m: number, y: number) => {
    const parts: DateParts = { day: d, month: m, year: y };
    setInputValue(formatDateDMY(parts));
    setError(null);
    onCalculate(parts);
  };

  return (
    <section id="calculator" className="w-full max-w-xl mx-auto pt-6 sm:pt-10 pb-8 px-4">
      {/* Hero Headline from Stitch Design */}
      <div className="text-center mb-8 sm:mb-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
          How old are you, <span className="text-indigo-600 dark:text-indigo-400">exactly?</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
          Discover your precise age down to the day. Uncover hidden milestones and gain a new
          perspective on your chronological journey through a beautifully minimal interface.
        </p>
      </div>

      {/* Main Calculation Card matching Stitch screenshot */}
      <div className="bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-8 shadow-xl shadow-indigo-900/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 text-center mb-5">
          When were you born?
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              id="dob-input"
              type="text"
              inputMode="numeric"
              placeholder="DD / MM / YYYY"
              value={inputValue}
              onChange={handleInputChange}
              maxLength={10}
              className={`w-full px-5 py-4 text-center sm:text-left text-lg sm:text-xl font-semibold tracking-wider rounded-2xl bg-slate-50 dark:bg-slate-900/90 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 border focus:outline-none transition-all ${
                error
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-500/20'
                  : 'border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'
              }`}
              aria-label="Date of birth in DD/MM/YYYY"
              aria-invalid={!!error}
              aria-describedby={error ? 'dob-error-msg' : undefined}
            />

            {/* Hidden native datepicker trigger with calendar icon */}
            <input
              ref={nativeDateRef}
              type="date"
              tabIndex={-1}
              onChange={handleNativeDateChange}
              max={formatDateISO(getTodayInLagos())}
              min="1900-01-01"
              className="sr-only"
              aria-hidden="true"
            />

            <button
              id="open-calendar-picker-btn"
              type="button"
              onClick={() => {
                try {
                  nativeDateRef.current?.showPicker();
                } catch {
                  nativeDateRef.current?.focus();
                }
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Select date with calendar"
              aria-label="Open date picker calendar"
            >
              <Calendar className="w-5 h-5" />
            </button>
          </div>

          {/* User-friendly Error message */}
          {error && (
            <div
              id="dob-error-msg"
              className="flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs sm:text-sm px-1 font-medium animate-in fade-in duration-150"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Primary Calculate Button in Stitch Indigo */}
          <button
            id="calculate-my-age-btn"
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold text-base sm:text-lg shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
          >
            <span>Calculate My Age</span>
          </button>
        </form>

        {/* Quick Sample Dates */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-center flex-wrap gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1 font-medium text-[11px] uppercase tracking-wider text-slate-400">
            <Sparkles className="w-3 h-3 text-indigo-500" /> Samples:
          </span>
          <button
            id="sample-date-1"
            type="button"
            onClick={() => handleQuickSelect(14, 1, 2002)}
            className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 transition-colors font-mono"
          >
            14/01/2002
          </button>
          <button
            id="sample-date-2"
            type="button"
            onClick={() => handleQuickSelect(15, 1, 1992)}
            className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 transition-colors font-mono"
          >
            15/01/1992
          </button>
          <button
            id="sample-date-3"
            type="button"
            onClick={() => handleQuickSelect(5, 4, 2005)}
            className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 transition-colors font-mono"
          >
            05/04/2005
          </button>
          <button
            id="sample-date-leap"
            type="button"
            onClick={() => handleQuickSelect(29, 2, 2004)}
            className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 transition-colors font-mono"
            title="Leap Day (29 Feb)"
          >
            29/02/2004  leap
          </button>
        </div>

        {/* Privacy Note & Educational Disclaimer */}
        <div className="mt-5 space-y-2 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
            <span>Your date stays private. Calculations happen in your browser.</span>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            AgeNaija is a software project for educational and informational purposes. Results are based on the date entered and are not an official form of age verification.
          </p>
        </div>
      </div>
    </section>
  );
};
