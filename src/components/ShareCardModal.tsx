import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Download, Share2, Check, Sparkles } from 'lucide-react';
import { AgeResult, NextBirthdayResult } from '../types';

interface ShareCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: AgeResult;
  birthdayData: NextBirthdayResult;
  onShowToast: (title: string, desc?: string, type?: 'success' | 'error' | 'info') => void;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({
  isOpen,
  onClose,
  result,
  birthdayData,
  onShowToast,
}) => {
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const getShareText = () => {
    return `🇳🇬 I'm ${result.years} years, ${result.months} months, ${result.days} days old!\n\n📅 Born: ${result.formattedBirthDate}\n🎂 Next Birthday: ${birthdayData.formattedDate} (${birthdayData.daysToGo} days to go)\n✨ Star Sign: ${result.starSign.name} (${result.starSign.symbol})\n\nCalculated with AgeNaija — Know your age. Down to the day.`;
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(getShareText());
      setCopied(true);
      onShowToast('Age result copied!', 'Share text copied to clipboard.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onShowToast('Could not copy', 'Please copy manually.', 'error');
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `My Age on AgeNaija`,
          text: getShareText(),
          url: window.location.href,
        });
        onShowToast('Shared successfully!');
      } catch {
        // User cancelled
      }
    } else {
      handleCopyText();
    }
  };

  const handleDownloadImage = () => {
    setIsGenerating(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background Gradient
      const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
      grad.addColorStop(0, '#090d16');
      grad.addColorStop(0.5, '#0f172a');
      grad.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1080);

      // Decorative circles
      ctx.beginPath();
      ctx.arc(950, 150, 200, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(79, 70, 229, 0.15)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(100, 950, 250, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
      ctx.fill();

      // Card Container
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 3;
      ctx.roundRect(80, 80, 920, 920, 40);
      ctx.fill();
      ctx.stroke();

      // Brand Header
      ctx.fillStyle = '#818cf8';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText('AgeNaija 🇳🇬', 140, 170);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '22px sans-serif';
      ctx.fillText('Know your age. Down to the day.', 140, 210);

      // Badge
      ctx.fillStyle = 'rgba(99, 102, 241, 0.2)';
      ctx.roundRect(140, 260, 360, 48, 24);
      ctx.fill();
      ctx.fillStyle = '#c7d2fe';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('EXACT CHRONOLOGICAL AGE', 165, 292);

      // Big Age
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 80px sans-serif';
      ctx.fillText(`${result.years} years`, 140, 410);

      ctx.fillStyle = '#a5b4fc';
      ctx.font = 'bold 64px sans-serif';
      ctx.fillText(`${result.months} months, ${result.days} days`, 140, 490);

      // Born info
      ctx.fillStyle = '#94a3b8';
      ctx.font = '28px sans-serif';
      ctx.fillText(`Born: ${result.formattedBirthDate}`, 140, 565);

      // Divider
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(140, 610);
      ctx.lineTo(940, 610);
      ctx.stroke();

      // Stats 3-Col Box
      // Total Days
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.roundRect(140, 640, 240, 130, 20);
      ctx.fill();
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('TOTAL DAYS', 165, 680);
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText(result.totalDays.toLocaleString(), 165, 735);

      // Next Birthday
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.roundRect(420, 640, 240, 130, 20);
      ctx.fill();
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('NEXT BIRTHDAY', 445, 680);
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText(`${birthdayData.daysToGo} days`, 445, 735);

      // Star Sign
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.roundRect(700, 640, 240, 130, 20);
      ctx.fill();
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('STAR SIGN', 725, 680);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(`${result.starSign.symbol} ${result.starSign.name}`, 725, 735);

      // Footer
      ctx.fillStyle = '#64748b';
      ctx.font = '22px sans-serif';
      ctx.fillText('Calculate yours at AgeNaija · 100% Private Browser Calculation', 140, 890);

      // Download
      const link = document.createElement('a');
      link.download = `AgeNaija-Result-${result.years}Y-${result.months}M.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      onShowToast('Card Downloaded!', 'Image saved to your downloads.');
    } catch {
      onShowToast('Download failed', 'Please use text copy instead.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            className="relative w-full max-w-md bg-white dark:bg-[#111728] rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 z-10"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  Share Your Age Result
                </h3>
              </div>
              <button
                id="close-share-modal-btn"
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Card Preview */}
            <div className="mt-5 p-5 rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-900 text-white shadow-md border border-indigo-500/20">
              <div className="flex items-center justify-between text-xs text-indigo-300 font-semibold">
                <span>AgeNaija 🇳🇬</span>
                <span>{result.starSign.symbol} {result.starSign.name}</span>
              </div>

              <div className="mt-4">
                <p className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {result.years} years, {result.months}m, {result.days}d
                </p>
                <p className="text-xs text-indigo-200 mt-1">
                  Born: {result.formattedBirthDate}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-indigo-800/60 flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>Days lived: {result.totalDays.toLocaleString()}</span>
                <span>Next: {birthdayData.daysToGo}d</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2.5">
              <button
                id="share-card-copy-btn"
                onClick={handleCopyText}
                className="w-full py-3 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold text-sm flex items-center justify-center gap-2 transition-colors border border-indigo-200/60 dark:border-indigo-800/60"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Formatted Text'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  id="share-card-download-btn"
                  onClick={handleDownloadImage}
                  disabled={isGenerating}
                  className="py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>{isGenerating ? 'Generating...' : 'Download Card'}</span>
                </button>

                <button
                  id="share-card-native-btn"
                  onClick={handleNativeShare}
                  className="py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share App</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
