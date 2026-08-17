import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Calendar as CalendarIcon, RotateCcw } from 'lucide-react';
import { DateParts } from '../types';
import {
  getDaysInMonth,
  getTodayInLagos,
  compareDates,
  formatDateDMY,
  isLeapYear,
} from '../utils/dateEngine';

interface CalendarPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDate: (date: DateParts) => void;
  selectedDate?: DateParts | null;
  mode?: 'dob' | 'reference';
  title?: string;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const MONTH_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

const DAY_LABELS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export const CalendarPickerModal: React.FC<CalendarPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectDate,
  selectedDate,
  mode = 'dob',
  title = mode === 'dob' ? 'Select Date of Birth' : 'Select Date',
}) => {
  const today = getTodayInLagos();

  // Initial viewing month/year
  const initialYear = selectedDate ? selectedDate.year : (mode === 'dob' ? 2000 : today.year);
  const initialMonth = selectedDate ? selectedDate.month : (mode === 'dob' ? 1 : today.month);

  const [viewYear, setViewYear] = useState<number>(initialYear);
  const [viewMonth, setViewMonth] = useState<number>(initialMonth);
  const [viewMode, setViewMode] = useState<'days' | 'months' | 'years'>('days');
  const [decadeStart, setDecadeStart] = useState<number>(() => Math.floor(initialYear / 10) * 10);

  const modalRef = useRef<HTMLDivElement>(null);

  // Sync when selectedDate changes or modal opens
  useEffect(() => {
    if (isOpen) {
      const yr = selectedDate ? selectedDate.year : (mode === 'dob' ? 2000 : today.year);
      const mo = selectedDate ? selectedDate.month : (mode === 'dob' ? 1 : today.month);
      setViewYear(yr);
      setViewMonth(mo);
      setDecadeStart(Math.floor(yr / 10) * 10);
      setViewMode('days');
    }
  }, [isOpen, selectedDate, mode]);

  // Keyboard accessibility: Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scrolling while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Month navigation
  const handlePrevMonth = () => {
    if (viewMonth === 1) {
      setViewMonth(12);
      setViewYear((prev) => prev - 1);
    } else {
      setViewMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 12) {
      setViewMonth(1);
      setViewYear((prev) => prev + 1);
    } else {
      setViewMonth((prev) => prev + 1);
    }
  };

  // Decade navigation for Year selector
  const handlePrevDecade = () => {
    setDecadeStart((prev) => Math.max(1900, prev - 10));
  };

  const handleNextDecade = () => {
    setDecadeStart((prev) => Math.min(2090, prev + 10));
  };

  // Date validity check
  const isDateDisabled = (day: number, month: number, year: number) => {
    const candidate: DateParts = { day, month, year };
    if (mode === 'dob') {
      // For DOB: disabled if candidate is today or in the future
      return compareDates(candidate, today) >= 0;
    }
    return false;
  };

  const isTodayDate = (day: number, month: number, year: number) => {
    return day === today.day && month === today.month && year === today.year;
  };

  const isSelectedDate = (day: number, month: number, year: number) => {
    if (!selectedDate) return false;
    return (
      day === selectedDate.day &&
      month === selectedDate.month &&
      year === selectedDate.year
    );
  };

  const handleDayClick = (day: number) => {
    if (isDateDisabled(day, viewMonth, viewYear)) return;
    const chosen: DateParts = { day, month: viewMonth, year: viewYear };
    onSelectDate(chosen);
    onClose();
  };

  // Build calendar matrix
  // Month is 1-indexed, day of week for 1st of month: 0=Sun, 1=Mon, ..., 6=Sat
  const firstDayOfMonth = new Date(Date.UTC(viewYear, viewMonth - 1, 1)).getUTCDay();
  // Adjust so Monday is 0, Sunday is 6
  const startDayIndex = (firstDayOfMonth + 6) % 7;

  const daysInCurrentMonth = getDaysInMonth(viewYear, viewMonth);
  const prevMonth = viewMonth === 1 ? 12 : viewMonth - 1;
  const prevYear = viewMonth === 1 ? viewYear - 1 : viewYear;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  // Quick decade chips
  const decadePresets = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs transition-opacity"
      />

      {/* Calendar Card / Sheet */}
      <motion.div
        ref={modalRef}
        initial={{ y: 40, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.96 }}
        transition={{ type: 'spring', damping: 26, stiffness: 320 }}
        className="relative w-full max-w-sm bg-white dark:bg-[#111728] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-200 dark:border-slate-800 z-10 max-h-[92vh] overflow-y-auto flex flex-col"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <CalendarIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-tight">
                {title}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Format: <span className="font-semibold text-indigo-600 dark:text-indigo-400">DD/MM/YYYY</span>
              </p>
            </div>
          </div>

          <button
            id="close-calendar-modal-btn"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label="Close date picker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation & Mode Selector Bar */}
        <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
          {viewMode === 'days' && (
            <>
              <button
                id="cal-prev-month-btn"
                type="button"
                onClick={handlePrevMonth}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                id="cal-toggle-view-mode-btn"
                type="button"
                onClick={() => setViewMode(viewMode === 'days' ? 'months' : 'days')}
                className="py-1.5 px-3 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-900 dark:text-white font-extrabold text-sm sm:text-base flex items-center gap-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Click to switch to Month and Year selection"
              >
                <span>{MONTH_NAMES[viewMonth - 1]}</span>
                <span className="text-indigo-600 dark:text-indigo-400">{viewYear}</span>
                <span className="text-xs text-slate-400 ml-0.5">▾</span>
              </button>

              <button
                id="cal-next-month-btn"
                type="button"
                onClick={handleNextMonth}
                className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="Next month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {viewMode === 'months' && (
            <div className="w-full flex items-center justify-between">
              <button
                id="cal-to-year-view-btn"
                type="button"
                onClick={() => setViewMode('years')}
                className="py-1.5 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-extrabold text-sm flex items-center gap-1 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
                aria-label="Select Year"
              >
                <span>Year: {viewYear}</span>
                <span className="text-xs">▾</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('days')}
                className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 px-2 py-1"
              >
                Back to Days
              </button>
            </div>
          )}

          {viewMode === 'years' && (
            <div className="w-full flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevDecade}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Previous decade"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                {decadeStart} – {decadeStart + 9}
              </span>

              <button
                type="button"
                onClick={handleNextDecade}
                className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Next decade"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* View Mode Content */}
        <div className="mt-3 min-h-[250px] flex-1">
          {/* DAY GRID VIEW */}
          {viewMode === 'days' && (
            <div>
              {/* Day Labels */}
              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase pb-2">
                {DAY_LABELS.map((lbl, idx) => (
                  <div key={idx}>{lbl}</div>
                ))}
              </div>

              {/* Day Cells */}
              <div className="grid grid-cols-7 gap-1 text-center" role="grid">
                {/* Preceding Month Padding */}
                {Array.from({ length: startDayIndex }).map((_, idx) => {
                  const dayNum = daysInPrevMonth - startDayIndex + idx + 1;
                  return (
                    <div
                      key={`prev-${idx}`}
                      className="h-10 flex items-center justify-center text-xs text-slate-300 dark:text-slate-700 font-medium select-none"
                      aria-hidden="true"
                    >
                      {dayNum}
                    </div>
                  );
                })}

                {/* Current Month Days */}
                {Array.from({ length: daysInCurrentMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const disabled = isDateDisabled(day, viewMonth, viewYear);
                  const isToday = isTodayDate(day, viewMonth, viewYear);
                  const isSelected = isSelectedDate(day, viewMonth, viewYear);

                  return (
                    <button
                      key={`curr-${day}`}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleDayClick(day)}
                      aria-label={`Select ${day} ${MONTH_NAMES[viewMonth - 1]} ${viewYear}`}
                      aria-disabled={disabled}
                      aria-selected={isSelected}
                      className={`h-10 rounded-xl text-xs sm:text-sm font-semibold flex flex-col items-center justify-center relative transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        isSelected
                          ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30'
                          : isToday
                          ? 'border-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50/50 dark:bg-indigo-950/30'
                          : disabled
                          ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400'
                      }`}
                    >
                      <span>{day}</span>
                      {isToday && !isSelected && (
                        <span className="w-1 h-1 rounded-full bg-indigo-600 dark:bg-indigo-400 absolute bottom-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* MONTH GRID VIEW */}
          {viewMode === 'months' && (
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              {MONTH_SHORT.map((mName, idx) => {
                const monthNum = idx + 1;
                const isCurrentView = monthNum === viewMonth;
                return (
                  <button
                    key={mName}
                    type="button"
                    onClick={() => {
                      setViewMonth(monthNum);
                      setViewMode('days');
                    }}
                    className={`py-3 rounded-2xl text-xs sm:text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      isCurrentView
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600'
                    }`}
                  >
                    {mName}
                  </button>
                );
              })}
            </div>
          )}

          {/* YEAR GRID VIEW */}
          {viewMode === 'years' && (
            <div className="space-y-3 pt-1">
              {/* Decade jump chips */}
              <div className="flex items-center flex-wrap gap-1">
                {decadePresets.map((dec) => (
                  <button
                    key={dec}
                    type="button"
                    onClick={() => setDecadeStart(dec)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-bold font-mono transition-colors ${
                      decadeStart === dec
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {dec}s
                  </button>
                ))}
              </div>

              {/* 10-Year Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {Array.from({ length: 12 }).map((_, idx) => {
                  const yr = decadeStart - 1 + idx;
                  if (yr < 1900 || yr > 2099) return null;
                  const isCurrentYr = yr === viewYear;
                  return (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => {
                        setViewYear(yr);
                        setViewMode('months');
                      }}
                      className={`py-2.5 rounded-xl text-xs font-bold font-mono transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                        isCurrentYr
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-600'
                      }`}
                    >
                      {yr}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
          {mode === 'dob' ? (
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              * Dates after yesterday are disabled for DOB.
            </span>
          ) : (
            <button
              id="cal-use-today-btn"
              type="button"
              onClick={() => {
                onSelectDate(today);
                onClose();
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Use Today ({formatDateDMY(today)})</span>
            </button>
          )}

          {viewMode !== 'days' && (
            <button
              type="button"
              onClick={() => setViewMode('days')}
              className="ml-auto font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Show Calendar Days
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
