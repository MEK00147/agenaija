import React from 'react';
import { Flag, CheckCircle2, CircleDot, Clock } from 'lucide-react';
import { Milestone } from '../types';

interface LifeMilestonesTimelineProps {
  milestones: Milestone[];
}

export const LifeMilestonesTimeline: React.FC<LifeMilestonesTimelineProps> = ({ milestones }) => {
  return (
    <section
      id="milestones"
      className="bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-7 shadow-lg shadow-indigo-950/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800"
    >
      <div className="flex items-center gap-2 pb-5 border-b border-slate-100 dark:border-slate-800/80">
        <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
          <Flag className="w-5 h-5" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Life Milestones
        </h2>
      </div>

      <div className="mt-6 relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
        {milestones.map((m) => {
          const isPassed = m.status === 'PASSED';
          const isCurrent = m.status === 'CURRENT';

          return (
            <div key={m.age} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-6 sm:-left-8 top-4 flex items-center justify-center">
                {isPassed ? (
                  <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-4 ring-white dark:ring-[#111728]">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                ) : isCurrent ? (
                  <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center ring-4 ring-indigo-100 dark:ring-indigo-950 animate-pulse">
                    <CircleDot className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 ring-4 ring-white dark:ring-[#111728]" />
                )}
              </div>

              {/* Milestone Card */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isCurrent
                    ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-300 dark:border-indigo-800 shadow-sm'
                    : isPassed
                    ? 'bg-slate-50/60 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60'
                    : 'bg-white dark:bg-slate-900/20 border-slate-100 dark:border-slate-800/40 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                      {m.age}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Years
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider border ${
                      isPassed
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                        : isCurrent
                        ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {m.status}
                  </span>
                </div>

                <p className="mt-1 font-bold text-sm sm:text-base text-slate-800 dark:text-slate-200">
                  {m.title}
                </p>

                {m.subtitle && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {m.subtitle}
                  </p>
                )}

                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold uppercase tracking-wider font-mono">
                    {m.formattedDate}
                  </span>
                  <span className="font-medium text-slate-600 dark:text-slate-300">
                    {m.diffText}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
