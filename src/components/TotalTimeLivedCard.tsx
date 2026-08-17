import React from 'react';
import { Hourglass, Info } from 'lucide-react';
import { AgeResult } from '../types';

interface TotalTimeLivedCardProps {
  result: AgeResult;
}

export const TotalTimeLivedCard: React.FC<TotalTimeLivedCardProps> = ({ result }) => {
  const stats = [
    {
      label: 'TOTAL DAYS',
      value: result.totalDays.toLocaleString(),
      sub: 'Calendar days lived',
    },
    {
      label: 'TOTAL WEEKS',
      value: result.totalWeeks.toLocaleString(),
      sub: 'Full weeks elapsed',
    },
    {
      label: 'TOTAL MONTHS',
      value: result.totalMonths.toLocaleString(),
      sub: 'Months lived',
    },
    {
      label: 'TOTAL HOURS',
      value: result.estimatedHours.toLocaleString(),
      sub: 'Estimated hours',
      isEstimated: true,
    },
    {
      label: 'TOTAL MINUTES',
      value: result.estimatedMinutes.toLocaleString(),
      sub: 'Estimated minutes',
      isEstimated: true,
    },
    {
      label: 'TOTAL SECONDS',
      value: result.estimatedSeconds.toLocaleString(),
      sub: 'Estimated seconds',
      isEstimated: true,
    },
  ];

  return (
    <div
      id="total-time-lived-card"
      className="bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-7 shadow-lg shadow-indigo-950/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800"
    >
      <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800/80">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Total Time Lived
        </h2>
        <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
          <Hourglass className="w-5 h-5 stroke-[2]" />
        </div>
      </div>

      {/* Grid of 6 stats matching Stitch screenshot */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4 mt-5">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800/60 flex flex-col justify-between hover:border-indigo-200 dark:hover:border-indigo-900/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {stat.label}
              </span>
              {stat.isEstimated && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
                  Est.
                </span>
              )}
            </div>

            <p className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400 break-words font-sans">
              {stat.value}
            </p>

            <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800/50">
        <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
        <span>
          Days and weeks are calculated with calendar precision. Hours, minutes, and seconds are labeled as <strong>Estimated</strong> because birth time was not supplied.
        </span>
      </div>
    </div>
  );
};
