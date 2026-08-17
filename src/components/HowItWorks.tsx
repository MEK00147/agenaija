import React from 'react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '1',
      title: 'Enter Details',
      desc: 'Input your precise date of birth to establish the baseline timeline.',
    },
    {
      num: '2',
      title: 'Calculate',
      desc: 'Our engine computes exact chronological data down to the day using calendar arithmetic.',
    },
    {
      num: '3',
      title: 'Explore',
      desc: 'Review upcoming milestones, birthday countdowns, and chronological breakdowns instantly.',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-8 shadow-lg shadow-indigo-950/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800"
    >
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 pb-5 border-b border-slate-100 dark:border-slate-800/80">
        How it Works
      </h2>

      <div className="mt-6 space-y-6">
        {steps.map((s, idx) => (
          <div key={idx} className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-indigo-700 dark:text-indigo-300 font-black text-sm shrink-0 mt-0.5">
              {s.num}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {s.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
