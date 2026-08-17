import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MobileMenu } from './components/MobileMenu';
import { HeroCalculator } from './components/HeroCalculator';
import { WaitingState } from './components/WaitingState';
import { PrimaryResultCard } from './components/PrimaryResultCard';
import { TotalTimeLivedCard } from './components/TotalTimeLivedCard';
import { NextBirthdayCard } from './components/NextBirthdayCard';
import { LifeMilestonesTimeline } from './components/LifeMilestonesTimeline';
import { AgeTimeMachine } from './components/AgeTimeMachine';
import { HowItWorks } from './components/HowItWorks';
import { PrivacyCard } from './components/PrivacyCard';
import { FAQAccordion } from './components/FAQAccordion';
import { Footer } from './components/Footer';
import { Toast, ToastMessage } from './components/Toast';
import { ShareCardModal } from './components/ShareCardModal';
import { DateParts, AgeResult, NextBirthdayResult, Milestone, ThemeMode } from './types';
import {
  calculateAge,
  calculateNextBirthday,
  calculateMilestones,
  getTodayInLagos,
} from './utils/dateEngine';
import { Share2, RefreshCw } from 'lucide-react';

export default function App() {
  const [birthDate, setBirthDate] = useState<DateParts | null>(null);
  const [ageResult, setAgeResult] = useState<AgeResult | null>(null);
  const [nextBirthday, setNextBirthday] = useState<NextBirthdayResult | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [shareModalOpen, setShareModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Theme Management
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('agenaija_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('agenaija_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (title: string, description?: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Perform Calculation
  const handleCalculate = (dob: DateParts) => {
    const today = getTodayInLagos();
    const result = calculateAge(dob, today);
    const nxtBday = calculateNextBirthday(dob, today);
    const mStones = calculateMilestones(dob, today);

    setBirthDate(dob);
    setAgeResult(result);
    setNextBirthday(nxtBday);
    setMilestones(mStones);

    // Smooth scroll down slightly to results on mobile
    setTimeout(() => {
      const resultElem = document.getElementById('primary-age-result');
      if (resultElem) {
        resultElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleReset = () => {
    setBirthDate(null);
    setAgeResult(null);
    setNextBirthday(null);
    setMilestones([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Sticky Header */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onReset={handleReset}
      />

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 pb-16">
        {/* DOB Input Hero Section */}
        <HeroCalculator
          onCalculate={handleCalculate}
          initialBirthDate={birthDate}
        />

        {/* Dynamic Display: Results OR Waiting State */}
        {ageResult && nextBirthday ? (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Primary Exact Age Card */}
            <div className="bg-white dark:bg-[#111728] rounded-3xl p-6 sm:p-8 shadow-xl shadow-indigo-950/5 dark:shadow-black/40 border border-slate-200/80 dark:border-slate-800">
              <PrimaryResultCard
                result={ageResult}
                onReset={handleReset}
                onOpenShareModal={() => setShareModalOpen(true)}
              />

              {/* Action Buttons: Recalculate & Share Card */}
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-2 gap-3">
                <button
                  id="recalculate-new-date-top-btn"
                  onClick={handleReset}
                  className="py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Calculate Again</span>
                </button>

                <button
                  id="open-share-modal-btn"
                  onClick={() => setShareModalOpen(true)}
                  className="py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share Result</span>
                </button>
              </div>
            </div>

            {/* Total Time Lived (6 stats) */}
            <TotalTimeLivedCard result={ageResult} />

            {/* Next Birthday & Star Sign */}
            <NextBirthdayCard
              birthdayData={nextBirthday}
              starSign={ageResult.starSign}
              holidayMatch={ageResult.holidayMatch}
            />

            {/* Life Milestones Timeline */}
            <LifeMilestonesTimeline milestones={milestones} />

            {/* Full-Width Recalculate Button matching Stitch screenshot */}
            <button
              id="recalculate-full-btn"
              onClick={handleReset}
              className="w-full py-4 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold text-base sm:text-lg shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Recalculate New Date</span>
            </button>
          </div>
        ) : (
          <WaitingState />
        )}

        {/* Secondary Modules (Always Accessible) */}
        <div className="mt-8 space-y-6">
          {/* Age Time Machine (Age on Any Date) */}
          <AgeTimeMachine
            initialBirthDate={birthDate}
            onShowToast={showToast}
          />

          {/* How It Works */}
          <HowItWorks />

          {/* Privacy Reassurance */}
          <PrivacyCard />

          {/* FAQ Accordion */}
          <FAQAccordion />
        </div>
      </main>

      {/* Share Modal */}
      {ageResult && nextBirthday && (
        <ShareCardModal
          isOpen={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
          result={ageResult}
          birthdayData={nextBirthday}
          onShowToast={showToast}
        />
      )}

      {/* Toast Notifications */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
