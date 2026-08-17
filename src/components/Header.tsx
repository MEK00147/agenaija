import React from 'react';
import { Menu, Sun, Moon, Sparkles } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  onReset,
}) => {
  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 w-full bg-white/90 dark:bg-[#090d16]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Mobile Menu & Logo */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-menu-btn"
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 -ml-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            id="header-logo-btn"
            onClick={onReset}
            className="flex items-center gap-2 text-left group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white shadow-sm shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <span className="font-black text-sm tracking-tight">₦</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-indigo-700 dark:text-indigo-400">
                  AgeNaija
                </span>
                <span className="inline-flex items-center px-1.5 py-0.2 text-[10px] font-bold uppercase tracking-wider rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  NG
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            id="nav-calculator"
            href="#calculator"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Calculator
          </a>
          <a
            id="nav-time-machine"
            href="#time-machine"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Age on Any Date
          </a>
          <a
            id="nav-milestones"
            href="#milestones"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Milestones
          </a>
          <a
            id="nav-how-it-works"
            href="#how-it-works"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            How it Works
          </a>
          <a
            id="nav-faq"
            href="#faq"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            FAQ
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label={`Switch theme (currently ${theme})`}
            title={`Toggle Dark/Light Mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400 animate-in spin-in-180 duration-200" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700 animate-in spin-in-180 duration-200" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
