import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Flag, HelpCircle, Shield, Sparkles, BookOpen } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const menuItems = [
    { label: 'Age Calculator', href: '#calculator', icon: Calendar },
    { label: 'Age on Any Date (Time Machine)', href: '#time-machine', icon: Clock },
    { label: 'Life Milestones', href: '#milestones', icon: Flag },
    { label: 'Nigerian Holidays', href: '#holidays-info', icon: Sparkles },
    { label: 'How it Works', href: '#how-it-works', icon: BookOpen },
    { label: 'Privacy Policy', href: '#privacy', icon: Shield },
    { label: 'Frequently Asked Questions', href: '#faq', icon: HelpCircle },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm md:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed top-0 left-0 bottom-0 z-50 w-4/5 max-w-xs bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between shadow-2xl md:hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-black text-sm">
                    ₦
                  </div>
                  <div>
                    <span className="font-extrabold text-lg tracking-tight text-indigo-700 dark:text-indigo-400">
                      AgeNaija
                    </span>
                  </div>
                </div>

                <button
                  id="close-mobile-menu-btn"
                  onClick={onClose}
                  className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-1">
                {menuItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              <p className="font-medium text-slate-700 dark:text-slate-300">
                AgeNaija — Lagos, Nigeria
              </p>
              <p className="mt-1">Know your age. Down to the day.</p>
              <p className="mt-2 text-[11px]">100% Browser Local & Private</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
