import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'How is age calculated on AgeNaija?',
      answer:
        'AgeNaija uses exact calendar arithmetic rather than naive division by 365 or millisecond estimates. We borrow exact days from preceding calendar months and compute true chronological years, months, and days.',
    },
    {
      question: 'Does AgeNaija accurately account for leap years?',
      answer:
        'Yes. Our engine incorporates full Gregorian calendar leap year rules (including divisible by 4, century non-leap years, and 400-year quadricentennial rules).',
    },
    {
      question: 'How are Leap Day birthdays (29 February) handled?',
      answer:
        'For individuals born on 29 February, chronological age increments precisely on 28 February / 1 March in non-leap years, and on 29 February during leap years.',
    },
    {
      question: 'Can I calculate age on another date or in the future?',
      answer:
        'Yes. Use the "Age Time Machine" section to compute your exact age on any past or future reference date (e.g. for NYSC mobilization checks, school applications, or retirement planning).',
    },
    {
      question: 'Does AgeNaija store or transmit my Date of Birth?',
      answer:
        'No. AgeNaija is completely private. All calculations happen inside your browser memory. We do not store, send, or save your date of birth on any server or database.',
    },
    {
      question: 'What date format should I enter?',
      answer:
        'AgeNaija uses the standard Nigerian date format: DD/MM/YYYY (Day / Month / Year). You can also use the integrated calendar icon to select your date.',
    },
    {
      question: 'Is AgeNaija an official government age-verification service?',
      answer:
        'No. AgeNaija is an independent software project developed for educational and informational purposes. Results are calculated solely based on the date you input and are not an official determination of age, nor a replacement for official identification documents (birth certificates, passports, national ID).',
    },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-8 shadow-lg shadow-indigo-950/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800"
    >
      <div className="flex items-center gap-2 pb-5 border-b border-slate-100 dark:border-slate-800/80">
        <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400">
          <HelpCircle className="w-5 h-5" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800/80">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="py-4 first:pt-1 last:pb-1">
              <button
                id={`faq-btn-${idx}`}
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between text-left gap-4 font-bold text-sm sm:text-base text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors focus:outline-none"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed animate-in fade-in duration-150">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
