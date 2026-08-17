import React, { useState, useRef } from 'react';
import { Calendar, Calculator, Copy, Share2, Check, AlertCircle, Sparkles } from 'lucide-react';
import { DateParts } from '../types';
import {
  parseDateString,
  validateDateParts,
  formatDateDMY,
  formatDateISO,
  calculateAge,
  getTodayInLagos,
  formatLongDate,
  compareDates
} from '../utils/dateEngine';

interface AgeTimeMachineProps {
  initialBirthDate?: DateParts | null;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
}

export const AgeTimeMachine: React.FC<AgeTimeMachineProps> = ({
  initialBirthDate,
  onShowToast,
}) => {
  const today = getTodayInLagos();
  const defaultTarget: DateParts = { year: 2050, month: 1, day: 1 };

  const [dobInput, setDobInput] = useState<string>(
    initialBirthDate ? formatDateDMY(initialBirthDate) : '15/01/1992'
  );
  const [targetInput, setTargetInput] = useState<string>(formatDateDMY(defaultTarget));
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const nativeDobRef = useRef<HTMLInputElement>(null);
  const nativeTargetRef = useRef<HTMLInputElement>(null);

  // Auto calculate initial
  const parseDob = parseDateString(dobInput) || (initialBirthDate || { day: 15, month: 1, year: 1992 });
  const parseTarget = parseDateString(targetInput) || defaultTarget;

  const [calculatedResult, setCalculatedResult] = useState<{
    years: number;
    months: number;
    days: number;
    dobStr: string;
    targetStr: string;
    isPast: boolean;
  } | null>(() => {
    if (parseDob && parseTarget) {
      const isPast = compareDates(parseTarget, parseDob) < 0;
      const res = isPast ? calculateAge(parseTarget, parseDob) : calculateAge(parseDob, parseTarget);
      return {
        years: res.years,
        months: res.months,
        days: res.days,
        dobStr: formatLongDate(parseDob),
        targetStr: formatLongDate(parseTarget),
        isPast,
      };
    }
    return null;
  });

  const handleCalculate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const dParts = parseDateString(dobInput);
    if (!dParts) {
      setError('Please enter a valid Date of Birth (DD/MM/YYYY).');
      return;
    }
    const valD = validateDateParts(dParts.day, dParts.month, dParts.year);
    if (!valD.isValid) {
      setError(valD.error || 'Invalid Date of Birth.');
      return;
    }

    const tParts = parseDateString(targetInput);
    if (!tParts) {
      setError('Please enter a valid Target Date (DD/MM/YYYY).');
      return;
    }
    const valT = validateDateParts(tParts.day, tParts.month, tParts.year);
    if (!valT.isValid) {
      setError(valT.error || 'Invalid Target Date.');
      return;
    }

    setError(null);
    const isPast = compareDates(tParts, dParts) < 0;
    const res = isPast ? calculateAge(tParts, dParts) : calculateAge(dParts, tParts);

    setCalculatedResult({
      years: res.years,
      months: res.months,
      days: res.days,
      dobStr: formatLongDate(dParts),
      targetStr: formatLongDate(tParts),
      isPast,
    });
  };

  const handleCopy = async () => {
    if (!calculatedResult) return;
    const text = `Age on ${calculatedResult.targetStr}: ${calculatedResult.years} yrs, ${calculatedResult.months} mo, ${calculatedResult.days} d (DOB: ${calculatedResult.dobStr})\nCalculated with AgeNaija`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onShowToast('Copied to clipboard!', 'Calculation text ready to paste.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onShowToast('Copy not supported', 'Please copy manually.', 'error');
    }
  };

  const handleShare = async () => {
    if (!calculatedResult) return;
    const text = `Age on ${calculatedResult.targetStr}: ${calculatedResult.years} yrs, ${calculatedResult.months} mo, ${calculatedResult.days} d.\nCalculated with AgeNaija.`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'AgeNaija Calculation',
          text,
          url: window.location.href,
        });
        onShowToast('Shared successfully!');
      } catch {
        // user cancelled or share unsupported
      }
    } else {
      handleCopy();
    }
  };

  const setTargetPreset = (parts: DateParts) => {
    setTargetInput(formatDateDMY(parts));
    setError(null);
    const dParts = parseDateString(dobInput);
    if (dParts) {
      const isPast = compareDates(parts, dParts) < 0;
      const res = isPast ? calculateAge(parts, dParts) : calculateAge(dParts, parts);
      setCalculatedResult({
        years: res.years,
        months: res.months,
        days: res.days,
        dobStr: formatLongDate(dParts),
        targetStr: formatLongDate(parts),
        isPast,
      });
    }
  };

  return (
    <section
      id="time-machine"
      className="bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-7 shadow-lg shadow-indigo-950/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800"
    >
      <div className="pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Age Time Machine
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          Calculate exact age on any specific date in the past or future.
        </p>
      </div>

      <form onSubmit={handleCalculate} className="mt-5 space-y-4">
        {/* DOB Input */}
        <div>
          <label
            htmlFor="time-machine-dob"
            className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
          >
            DATE OF BIRTH
          </label>
          <div className="relative">
            <input
              id="time-machine-dob"
              type="text"
              inputMode="numeric"
              placeholder="DD/MM/YYYY"
              value={dobInput}
              onChange={(e) => setDobInput(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            <input
              ref={nativeDobRef}
              type="date"
              tabIndex={-1}
              onChange={(e) => {
                const parts = parseDateString(e.target.value);
                if (parts) setDobInput(formatDateDMY(parts));
              }}
              className="sr-only"
            />
            <button
              id="tm-open-dob-picker-btn"
              type="button"
              onClick={() => {
                try {
                  nativeDobRef.current?.showPicker();
                } catch {
                  nativeDobRef.current?.focus();
                }
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Calendar className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Target Date Input */}
        <div>
          <label
            htmlFor="time-machine-target"
            className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5"
          >
            CALCULATE AGE ON
          </label>
          <div className="relative">
            <input
              id="time-machine-target"
              type="text"
              inputMode="numeric"
              placeholder="DD/MM/YYYY"
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            <input
              ref={nativeTargetRef}
              type="date"
              tabIndex={-1}
              onChange={(e) => {
                const parts = parseDateString(e.target.value);
                if (parts) setTargetInput(formatDateDMY(parts));
              }}
              className="sr-only"
            />
            <button
              id="tm-open-target-picker-btn"
              type="button"
              onClick={() => {
                try {
                  nativeTargetRef.current?.showPicker();
                } catch {
                  nativeTargetRef.current?.focus();
                }
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <Calendar className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Target Presets */}
        <div className="flex items-center flex-wrap gap-1.5 text-xs">
          <span className="text-[11px] text-slate-400 font-medium">Presets:</span>
          <button
            id="preset-2030"
            type="button"
            onClick={() => setTargetPreset({ day: 1, month: 1, year: 2030 })}
            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-[11px] font-mono"
          >
            01/01/2030
          </button>
          <button
            id="preset-2050"
            type="button"
            onClick={() => setTargetPreset({ day: 1, month: 1, year: 2050 })}
            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-[11px] font-mono"
          >
            01/01/2050
          </button>
          <button
            id="preset-today"
            type="button"
            onClick={() => setTargetPreset(today)}
            className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-[11px]"
          >
            Today
          </button>
        </div>

        {error && (
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          id="calculate-exact-age-tm-btn"
          type="submit"
          className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
        >
          <Calculator className="w-4 h-4" />
          <span>Calculate Exact Age</span>
        </button>
      </form>

      {/* Result Display matching Stitch screenshot */}
      {calculatedResult && (
        <div
          id="time-machine-result-card"
          className="mt-6 p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-indigo-50/70 via-white to-indigo-50/30 dark:from-slate-900/90 dark:via-[#111728] dark:to-indigo-950/30 border-2 border-indigo-500/30 dark:border-indigo-500/40 relative overflow-hidden"
        >
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {calculatedResult.isPast ? 'TIME BEFORE BIRTH' : 'CALCULATED AGE'}
            </span>

            <div className="mt-2 flex items-baseline justify-center gap-2">
              <span className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                {calculatedResult.years}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-slate-600 dark:text-slate-400">
                yrs
              </span>
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white ml-2">
                {calculatedResult.months}
              </span>
              <span className="text-base sm:text-lg font-bold text-slate-600 dark:text-slate-400">
                mo
              </span>
              <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white ml-2">
                {calculatedResult.days}
              </span>
              <span className="text-base sm:text-lg font-bold text-slate-600 dark:text-slate-400">
                d
              </span>
            </div>

            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
              On <strong className="text-slate-800 dark:text-slate-200">{calculatedResult.targetStr}</strong>
            </p>
          </div>

          {/* Action Buttons: COPY & SHARE */}
          <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-indigo-100 dark:border-slate-800">
            <button
              id="copy-time-machine-btn"
              type="button"
              onClick={handleCopy}
              className="py-2.5 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors border border-indigo-200/60 dark:border-indigo-800/60"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>

            <button
              id="share-time-machine-btn"
              type="button"
              onClick={handleShare}
              className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Share2 className="w-4 h-4" />
              <span>SHARE</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
