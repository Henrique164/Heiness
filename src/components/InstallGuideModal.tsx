import React, { useEffect, useState } from 'react';
import { Download, MoreVertical, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { TranslationDict } from '../i18n';

interface InstallGuideModalProps {
  open: boolean;
  defaultIOS: boolean;
  isInstallable: boolean;
  onDirectInstall: () => void;
  onClose: () => void;
  t: TranslationDict;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({
  open,
  defaultIOS,
  isInstallable,
  onDirectInstall,
  onClose,
  t,
}) => {
  const [platformTab, setPlatformTab] = useState<'ios' | 'android'>(defaultIOS ? 'ios' : 'android');

  useEffect(() => {
    if (!open) return;
    setPlatformTab(defaultIOS ? 'ios' : 'android');
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [open, defaultIOS, onClose]);

  const steps = platformTab === 'ios' ? t.installGuide.iosSteps : t.installGuide.androidSteps;

  const renderStepIcon = (idx: number) => {
    if (platformTab === 'ios') {
      if (idx === 0) return <Smartphone className="h-4 w-4" />;
      if (idx === 1) return <Share className="h-4 w-4" />;
      return <PlusSquare className="h-4 w-4" />;
    }
    if (idx === 0) return <MoreVertical className="h-4 w-4" />;
    if (idx === 1) return <Download className="h-4 w-4" />;
    return <Smartphone className="h-4 w-4" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-t-[28px] border border-slate-200/80 bg-white shadow-2xl dark:border-white/[0.10] dark:bg-[#11141D] sm:rounded-3xl"
          >
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
              <div className="h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            <div className="flex items-start justify-between gap-4 px-6 pb-3 pt-3 sm:pt-6">
              <div>
                <h2
                  id="install-guide-title"
                  className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white"
                >
                  {t.installGuide.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {t.installGuide.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.detail.close}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-white/[0.08] dark:text-slate-300 dark:hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-2 sm:pb-6">
              {/* Segmented Platform Tabs */}
              <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setPlatformTab('ios')}
                  className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    platformTab === 'ios'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {t.installGuide.iosTab}
                </button>
                <button
                  type="button"
                  onClick={() => setPlatformTab('android')}
                  className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                    platformTab === 'android'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {t.installGuide.androidTab}
                </button>
              </div>

              {/* Numbered Steps */}
              <ol className="space-y-3">
                {steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-white/[0.07] dark:bg-white/[0.03]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/12 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                      {renderStepIcon(idx)}
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {idx + 1}. {step.title}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Actions */}
              <div className="space-y-2.5 pt-1">
                {isInstallable && (
                  <button
                    type="button"
                    onClick={() => {
                      onDirectInstall();
                      onClose();
                    }}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <Download className="h-4 w-4" />
                    <span>{t.installGuide.directInstallBtn}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className={`min-h-[46px] w-full rounded-2xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                    isInstallable
                      ? 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.12]'
                      : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                  }`}
                >
                  {t.installGuide.gotIt}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
