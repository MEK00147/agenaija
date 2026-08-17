import React, { useEffect } from 'react';
import { Calendar, Cake, Share2, RefreshCw, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AgeResult } from '../types';

interface PrimaryResultCardProps {
  result: AgeResult;
  onReset: () => void;
  onOpenShareModal: () => void;
}

export const PrimaryResultCard: React.FC<PrimaryResultCardProps> = ({
  result,
  onReset,
  onOpenShareModal,
}) => {
  useEffect(() => {
    if (result.isBirthdayToday) {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Safe fallback
      }
    }
  }, [result.isBirthdayToday]);

  return (
    <div
      id="primary-age-result"
      className="w-full text-center space-y-4 pt-2 pb-6 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      {/* Top Badge: "Calculated as of today" */}
      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/60 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
        <Calendar className="w-3.5 h-3.5" />
        <span>Calculated as of today ({result.formattedReferenceDate})</span>
      </div>

      {/* Birthday Celebration Banner if today is birthday */}
      {result.isBirthdayToday && (
        <div
          id="birthday-celebration-banner"
          className="max-w-md mx-auto p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-indigo-500/10 border border-amber-300 dark:border-amber-700/60 text-amber-900 dark:text-amber-200 text-center animate-bounce duration-1000"
        >
          <div className="flex items-center justify-center gap-2 font-extrabold text-base sm:text-lg">
            <Cake className="w-5 h-5 text-amber-500" />
            <span>🎉 Happy Birthday!</span>
          </div>
          <p className="text-xs sm:text-sm mt-1 text-slate-700 dark:text-slate-300">
            Today you turn <strong className="text-indigo-600 dark:text-indigo-400">{result.years} years old</strong>. Wishing you many joyous returns!
          </p>
        </div>
      )}

      {/* Hero Age Statement */}
      <div className="pt-2">
        <p className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-800 dark:text-white leading-[1.15]">
          <span className="text-indigo-600 dark:text-indigo-400">{result.years}</span>
          <span className="text-slate-700 dark:text-slate-300 text-3xl sm:text-4xl md:text-5xl font-bold"> years, </span>
          <span className="text-indigo-600 dark:text-indigo-400">{result.months}</span>
          <span className="text-slate-700 dark:text-slate-300 text-3xl sm:text-4xl md:text-5xl font-bold"> months, </span>
          <span className="text-indigo-600 dark:text-indigo-400">{result.days}</span>
          <span className="text-slate-700 dark:text-slate-300 text-3xl sm:text-4xl md:text-5xl font-bold"> days</span>
        </p>

        <p className="mt-3 text-base sm:text-lg font-medium text-slate-600 dark:text-slate-400">
          Born <span className="font-semibold text-slate-800 dark:text-slate-200">{result.formattedBirthDate}</span>
        </p>

        {/* Age at last birthday badge */}
        <div className="mt-3 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 font-medium">
            <Award className="w-3.5 h-3.5 text-indigo-500" />
            Age at last birthday: <strong className="text-slate-800 dark:text-slate-200 font-bold">{result.ageAtLastBirthday}</strong>
          </span>
        </div>

        {/* Educational Disclaimer */}
        <p className="mt-4 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          AgeNaija is a software project for educational and informational purposes. Results are based on the date entered and are not an official form of age verification.
        </p>
      </div>
    </div>
  );
};
