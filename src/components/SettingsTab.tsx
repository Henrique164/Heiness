import React from 'react';
import {
  Bell,
  CheckCircle2,
  ChevronRight,
  Download,
  Globe,
  Moon,
  Smartphone,
  Sun,
} from 'lucide-react';
import type { TranslationDict } from '../i18n';
import type { Language } from '../types';

interface SettingsTabProps {
  isDark: boolean;
  onToggleTheme: () => void;
  notificationsEnabled: boolean;
  onToggleNotifications: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  isInstallable: boolean;
  isInstalled: boolean;
  onDirectInstall: () => void;
  onOpenInstallGuide: () => void;
  totalGamesCount: number;
  t: TranslationDict;
}

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'pt', label: 'Português (BR)' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
];

export const SettingsTab: React.FC<SettingsTabProps> = ({
  isDark,
  onToggleTheme,
  notificationsEnabled,
  onToggleNotifications,
  language,
  onChangeLanguage,
  isInstallable,
  isInstalled,
  onDirectInstall,
  onOpenInstallGuide,
  totalGamesCount,
  t,
}) => {
  return (
    <div className="mx-auto max-w-2xl space-y-7">
      {/* Header */}
      <section className="space-y-1.5">
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {t.settings.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 sm:text-[15px]">
          {t.settings.subtitle}
        </p>
      </section>

      {/* Group 1: Appearance & Preferences (iOS Grouped Rounded Block) */}
      <section className="space-y-2.5" aria-labelledby="settings-appearance-heading">
        <h2
          id="settings-appearance-heading"
          className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400"
        >
          {t.settings.sectionAppearance}
        </h2>

        <div className="divide-y divide-slate-200/80 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#131620]">
          {/* Theme Switch Row */}
          <div className="flex min-h-[64px] items-center justify-between gap-4 px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-blue-600/20 dark:text-blue-400">
                {isDark ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
              </div>
              <div>
                <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100">
                  {t.settings.darkMode}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isDark ? t.settings.darkModeDesc : t.settings.lightModeDesc}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={t.settings.darkMode}
              onClick={onToggleTheme}
              className={`relative inline-flex h-[31px] w-[51px] shrink-0 cursor-pointer items-center rounded-full p-[2px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                isDark ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`block h-[27px] w-[27px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  isDark ? 'translate-x-[20px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Notifications Switch Row */}
          <div className="flex min-h-[64px] items-center justify-between gap-4 px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
                <Bell className="h-[18px] w-[18px]" />
              </div>
              <div>
                <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100">
                  {t.settings.notifications}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {notificationsEnabled ? t.settings.notificationsOn : t.settings.notificationsOff}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={notificationsEnabled}
              aria-label={t.settings.notifications}
              onClick={onToggleNotifications}
              className={`relative inline-flex h-[31px] w-[51px] shrink-0 cursor-pointer items-center rounded-full p-[2px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                notificationsEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`block h-[27px] w-[27px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                  notificationsEnabled ? 'translate-x-[20px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Language Selector Row */}
          <div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                <Globe className="h-[18px] w-[18px]" />
              </div>
              <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100">
                {t.settings.language}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/[0.05]">
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onChangeLanguage(opt.code)}
                    className={`min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-blue-600 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Group 2: PWA / Home Screen Installation */}
      <section className="space-y-2.5" aria-labelledby="settings-pwa-heading">
        <h2
          id="settings-pwa-heading"
          className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400"
        >
          {t.settings.sectionPwa}
        </h2>

        <div className="divide-y divide-slate-200/80 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#131620]">
          {isInstalled ? (
            <div className="flex min-h-[64px] items-center gap-3.5 px-4 py-3.5 sm:px-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-[18px] w-[18px]" />
              </div>
              <div>
                <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100">
                  {t.settings.installedLabel}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.installedDesc}
                </p>
              </div>
            </div>
          ) : (
            isInstallable && (
              <button
                type="button"
                onClick={onDirectInstall}
                className="flex min-h-[64px] w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 active:bg-slate-100 dark:hover:bg-white/[0.03] dark:active:bg-white/[0.06] sm:px-5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Download className="h-[18px] w-[18px]" />
                  </div>
                  <div>
                    <p className="text-[15px] font-semibold text-blue-600 dark:text-blue-400">
                      {t.settings.installNow}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.settings.installNowDesc}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
              </button>
            )
          )}

          {/* How to Install Guide Row */}
          <button
            type="button"
            onClick={onOpenInstallGuide}
            className="flex min-h-[64px] w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 active:bg-slate-100 dark:hover:bg-white/[0.03] dark:active:bg-white/[0.06] sm:px-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/12 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                <Smartphone className="h-[18px] w-[18px]" />
              </div>
              <div>
                <p className="text-[15px] font-semibold text-slate-900 dark:text-slate-100">
                  {t.settings.howToInstall}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.howToInstallDesc}
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
          </button>
        </div>
      </section>

      {/* Group 3: About Heiness Company */}
      <section className="space-y-2.5" aria-labelledby="settings-about-heading">
        <h2
          id="settings-about-heading"
          className="px-2 text-xs font-semibold text-slate-500 dark:text-slate-400"
        >
          {t.settings.sectionAbout}
        </h2>

        <div className="overflow-hidden rounded-[22px] border border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-[#131620]">
          <div className="p-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0B0E17] border border-blue-500/25">
                <svg className="h-7 w-7" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                  <path d="M148 128H206V228H306V128H364V384H306V282H206V384H148V128Z" fill="#F8FAFC" />
                  <path d="M206 228H306V282H206V228Z" fill="#3B82F6" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {t.settings.aboutTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.settings.aboutTagline}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t.settings.aboutBody}
            </p>
          </div>

          <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-white/[0.07] dark:border-white/[0.07]">
            <div className="flex items-center justify-between px-5 py-3 text-sm">
              <span className="text-slate-500 dark:text-slate-400">{t.settings.foundedLabel}</span>
              <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100">
                2022
              </span>
            </div>
            <div className="flex items-center justify-between px-5 py-3 text-sm">
              <span className="text-slate-500 dark:text-slate-400">{t.settings.locationLabel}</span>
              <span className="font-medium text-slate-900 dark:text-slate-100">
                São Paulo, Brasil
              </span>
            </div>
            <div className="flex items-center justify-between px-5 py-3 text-sm">
              <span className="text-slate-500 dark:text-slate-400">{t.settings.catalogLabel}</span>
              <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100">
                {totalGamesCount}
              </span>
            </div>
            <div className="flex items-center justify-between px-5 py-3 text-sm">
              <span className="text-slate-500 dark:text-slate-400">{t.settings.versionLabel}</span>
              <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100">
                1.0.0
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
