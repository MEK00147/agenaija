import React from 'react';
import { Cake, Sparkles, PartyPopper } from 'lucide-react';
import { NextBirthdayResult, ZodiacSign, NigerianHoliday } from '../types';

interface NextBirthdayCardProps {
  birthdayData: NextBirthdayResult;
  starSign: ZodiacSign;
  holidayMatch?: NigerianHoliday | null;
}

export const NextBirthdayCard: React.FC<NextBirthdayCardProps> = ({
  birthdayData,
  starSign,
  holidayMatch,
}) => {
  return (
    <div className="space-y-4">
      {/* Next Birthday Card */}
      <div
        id="next-birthday-card"
        className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-950/30 dark:via-teal-950/10 dark:to-transparent bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-7 shadow-lg shadow-emerald-950/5 dark:shadow-black/40 border border-emerald-200/80 dark:border-emerald-900/50"
      >
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100 font-bold text-lg sm:text-xl">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
              <Cake className="w-5 h-5" />
            </div>
            <span>{birthdayData.isToday ? 'Birthday Celebration' : 'Your next birthday'}</span>
          </div>

          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
            {birthdayData.formattedDate}
          </span>
        </div>

        <div className="mt-4">
          {birthdayData.isToday ? (
            <div className="py-2 space-y-2">
              <div className="flex items-center gap-2">
                <PartyPopper className="w-6 h-6 text-emerald-600 dark:text-emerald-400 animate-bounce" />
                <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
                  🎉 Happy Birthday!
                </p>
              </div>
              <p className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200">
                Today you turn {birthdayData.todayTurningAge ?? birthdayData.turningAge}!
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                Your next birthday after today will be on <strong>{birthdayData.formattedDate}</strong> ({birthdayData.daysToGo} days away).
              </p>
            </div>
          ) : (
            <div>
              <p className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                {birthdayData.daysToGo}{' '}
                <span className="text-2xl sm:text-3xl font-bold text-slate-600 dark:text-slate-400">
                  days
                </span>
              </p>
              <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>You will turn {birthdayData.turningAge}</span>
              </div>
            </div>
          )}

          {/* Progress Bar through current age year */}
          <div className="mt-4 pt-1">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5 font-medium">
              <span>Current Year Progress</span>
              <span>{birthdayData.progressPercent}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden p-0.5 border border-slate-200/50 dark:border-slate-700/50">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-700"
                style={{ width: `${Math.max(4, birthdayData.progressPercent)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Star Sign Card matching Stitch screenshot */}
      <div
        id="star-sign-card"
        className="bg-white dark:bg-[#111728] rounded-3xl p-5 sm:p-6 shadow-md shadow-indigo-950/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between"
      >
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            STAR SIGN
          </span>
          <p className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-0.5">
            {starSign.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {starSign.dates} · {starSign.element} Sign
          </p>
        </div>

        <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 text-2xl font-serif shadow-sm">
          {starSign.symbol}
        </div>
      </div>

      {/* Nigerian Holiday Match (if any) */}
      {holidayMatch && (
        <div
          id="nigerian-holiday-match-card"
          className="bg-emerald-50 dark:bg-emerald-950/40 rounded-3xl p-5 border border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-200 animate-in fade-in duration-200"
        >
          <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-emerald-800 dark:text-emerald-300">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Nigerian Public Holiday Birthday</span>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Your birthday falls on Nigeria's <strong>{holidayMatch.name}</strong> ({holidayMatch.dateStr}).
          </p>
          <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-400">
            {holidayMatch.description}
          </p>
        </div>
      )}
    </div>
  );
};
