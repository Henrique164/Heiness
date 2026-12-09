import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FlaskConical,
  Mail,
  Smartphone,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { TranslationDict } from '../i18n';
import type { BetaGame, BetaOS, BetaRegistration, Language } from '../types';
import { MediaImage } from './MediaImage';

interface BetasTabProps {
  betas: BetaGame[];
  registrations: Record<string, BetaRegistration>;
  language: Language;
  t: TranslationDict;
  onSaveRegistration: (reg: BetaRegistration) => void;
  onRemoveRegistration: (gameId: string) => void;
}

export const BetasTab: React.FC<BetasTabProps> = ({
  betas,
  registrations,
  language,
  t,
  onSaveRegistration,
  onRemoveRegistration,
}) => {
  const [selectedBeta, setSelectedBeta] = useState<BetaGame | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [os, setOs] = useState<BetaOS>('Android');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [justSubmitted, setJustSubmitted] = useState<BetaRegistration | null>(null);

  const registeredCount = Object.keys(registrations).length;

  useEffect(() => {
    if (!selectedBeta) return;
    const existing = registrations[selectedBeta.id];
    if (existing) {
      setName(existing.name);
      setEmail(existing.email);
      setOs(existing.os);
      setJustSubmitted(existing);
    } else {
      const ua = window.navigator.userAgent.toLowerCase();
      setOs(/iphone|ipad|ipod/.test(ua) ? 'iOS' : 'Android');
      setErrors({});
      setJustSubmitted(null);
    }

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedBeta(null);
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [selectedBeta, registrations]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBeta) return;

    const nextErrors: { name?: string; email?: string } = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = t.betas.nameError;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = t.betas.emailError;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const codeSuffix = Math.floor(1000 + Math.random() * 9000);
    const registration: BetaRegistration = {
      gameId: selectedBeta.id,
      name: trimmedName,
      email: trimmedEmail,
      os,
      registeredAt: new Date().toISOString(),
      confirmationCode: `HN-${selectedBeta.id.slice(5, 8).toUpperCase()}-${codeSuffix}`,
    };

    onSaveRegistration(registration);
    setJustSubmitted(registration);
    setErrors({});
  };

  const renderStatus = (status: BetaGame['status']) => {
    if (status === 'open') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span>{t.betas.statusOpen}</span>
        </span>
      );
    }
    if (status === 'limited') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{t.betas.statusLimited}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <Clock className="h-3.5 w-3.5 shrink-0" />
        <span>{t.betas.statusSoon}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Intro */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.betas.title}
          </h1>
          <span className="text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums">
            {t.betas.registeredCount(registeredCount)}
          </span>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
          {t.betas.subtitle}
        </p>
      </section>

      {/* Beta Cards Grid */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {betas.map((beta) => {
          const registration = registrations[beta.id];
          const isRegistered = Boolean(registration);

          return (
            <article
              key={beta.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-[#131620]"
            >
              {/* Visual Header */}
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-slate-900">
                <MediaImage
                  src={beta.coverImage}
                  alt={beta.title}
                  titleFallback={beta.title}
                  accentFrom={beta.accentFrom}
                  accentTo={beta.accentTo}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B10]/85 via-[#090B10]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-4 pb-3 text-xs font-medium text-slate-200">
                  <span className="font-mono tabular-nums">{beta.buildVersion}</span>
                  <span>{beta.slotsText[language]}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {renderStatus(beta.status)}
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {beta.platforms.join(' · ')}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  {beta.title}
                </h2>

                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {beta.summary[language]}
                </p>

                <div className="mt-4 border-t border-slate-200/70 pt-3.5 text-xs leading-relaxed text-slate-500 dark:border-white/[0.07] dark:text-slate-400">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {t.betas.testFocusLabel}:{' '}
                  </span>
                  {beta.testFocus[language]}
                </div>

                {/* Action Footer */}
                <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                  {isRegistered ? (
                    <button
                      type="button"
                      onClick={() => setSelectedBeta(beta)}
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-600/25 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/15 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {t.betas.registeredBtn} · {registration.os}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedBeta(beta)}
                      className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                        beta.status === 'soon'
                          ? 'bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-white/[0.08] dark:text-slate-100 dark:hover:bg-white/[0.14]'
                          : 'bg-blue-600 text-white hover:bg-blue-500'
                      }`}
                    >
                      <FlaskConical className="h-4 w-4" />
                      <span>
                        {beta.status === 'soon' ? t.betas.notifyBtn : t.betas.registerBtn}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Beta Registration Modal / Bottom Sheet */}
      <AnimatePresence>
        {selectedBeta && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="beta-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedBeta(null)}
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
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {selectedBeta.title}
                  </p>
                  <h2
                    id="beta-modal-title"
                    className="mt-0.5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white"
                  >
                    {justSubmitted ? t.betas.successTitle : t.betas.formTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBeta(null)}
                  aria-label={t.detail.close}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-white/[0.08] dark:text-slate-300 dark:hover:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-1 sm:pb-6">
                {justSubmitted ? (
                  <div className="space-y-5">
                    <div className="flex items-start gap-3.5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-sm leading-relaxed text-emerald-900 dark:text-emerald-200">
                        {t.betas.successSubtitle}
                      </p>
                    </div>

                    <div className="divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-slate-50/70 dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-white/[0.03]">
                      <div className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="text-slate-500 dark:text-slate-400">
                          {t.betas.confirmationCodeLabel}
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                          {justSubmitted.confirmationCode}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="text-slate-500 dark:text-slate-400">
                          {t.betas.registeredForLabel}
                        </span>
                        <span className="font-medium text-slate-900 dark:text-white">
                          {justSubmitted.name}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="text-slate-500 dark:text-slate-400">
                          {t.betas.emailLabel}
                        </span>
                        <span className="truncate max-w-[200px] font-medium text-slate-900 dark:text-white">
                          {justSubmitted.email}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-4 py-3 text-sm">
                        <span className="text-slate-500 dark:text-slate-400">
                          {t.betas.osLabel}
                        </span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {justSubmitted.os}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedBeta(null)}
                        className="min-h-[48px] w-full rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                      >
                        {t.betas.doneBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onRemoveRegistration(selectedBeta.id);
                          setJustSubmitted(null);
                        }}
                        className="min-h-[44px] w-full rounded-xl px-4 py-2 text-xs font-medium text-slate-500 transition-colors hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400"
                      >
                        {t.betas.cancelRegistrationBtn}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {t.betas.formSubtitle}
                    </p>

                    {/* Name Input */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="beta-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {t.betas.nameLabel}
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="beta-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder={t.betas.namePlaceholder}
                          autoComplete="name"
                          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-[#161A26]"
                        />
                      </div>
                      {errors.name && (
                        <p className="text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="beta-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {t.betas.emailLabel}
                      </label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          id="beta-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder={t.betas.emailPlaceholder}
                          autoComplete="email"
                          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-[#161A26]"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* OS Selector (Android or iOS) */}
                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {t.betas.osLabel}
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(['Android', 'iOS'] as BetaOS[]).map((option) => {
                          const selected = os === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setOs(option)}
                              aria-pressed={selected}
                              className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition-all duration-150 ${
                                selected
                                  ? 'border-blue-600 bg-blue-600/10 text-blue-700 dark:border-blue-500 dark:bg-blue-500/20 dark:text-blue-200'
                                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]'
                              }`}
                            >
                              <Smartphone className="h-4 w-4" />
                              <span>{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="min-h-[48px] w-full rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        {t.betas.submitBtn}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
