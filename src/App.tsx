import { useCallback, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BetasTab } from './components/BetasTab';
import { BottomNav } from './components/BottomNav';
import { GameDetailModal } from './components/GameDetailModal';
import { InstallGuideModal } from './components/InstallGuideModal';
import { OfflineBanner } from './components/OfflineBanner';
import { SettingsTab } from './components/SettingsTab';
import { StoreTab } from './components/StoreTab';
import { BETA_GAMES, GAMES } from './data/games';
import { usePWAInstall } from './hooks/usePWAInstall';
import { TRANSLATIONS } from './i18n';
import type { BetaRegistration, Game, Language, TabId } from './types';

const STORAGE_THEME_KEY = 'heiness_theme';
const STORAGE_LANG_KEY = 'heiness_lang';
const STORAGE_NOTIF_KEY = 'heiness_notifications';
const STORAGE_BETAS_KEY = 'heiness_beta_registrations';

function readStoredTheme(): boolean {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'light') return false;
    return true; // Dark mode by default
  } catch {
    return true;
  }
}

function readStoredLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'pt' || saved === 'en' || saved === 'es') return saved;
    return 'pt';
  } catch {
    return 'pt';
  }
}

function readStoredNotifications(): boolean {
  try {
    return localStorage.getItem(STORAGE_NOTIF_KEY) === 'true';
  } catch {
    return false;
  }
}

function readStoredRegistrations(): Record<string, BetaRegistration> {
  try {
    const raw = localStorage.getItem(STORAGE_BETAS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, BetaRegistration>;
  } catch {
    return {};
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('store');
  const [isDark, setIsDark] = useState<boolean>(readStoredTheme);
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(readStoredNotifications);
  const [betaRegistrations, setBetaRegistrations] =
    useState<Record<string, BetaRegistration>>(readStoredRegistrations);

  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const t = TRANSLATIONS[language];

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#090B10' : '#F5F7FA');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : language;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  const handleToggleNotifications = async () => {
    const nextValue = !notificationsEnabled;
    if (nextValue && typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // Ignore browser permission rejection in embedded frames
      }
    }
    setNotificationsEnabled(nextValue);
    try {
      localStorage.setItem(STORAGE_NOTIF_KEY, String(nextValue));
    } catch {
      // Ignore storage quota errors
    }
    showToast(nextValue ? t.settings.notificationsToastOn : t.settings.notificationsToastOff);
  };

  const handleSaveBetaRegistration = (registration: BetaRegistration) => {
    setBetaRegistrations((prev) => {
      const next = { ...prev, [registration.gameId]: registration };
      try {
        localStorage.setItem(STORAGE_BETAS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleRemoveBetaRegistration = (gameId: string) => {
    setBetaRegistrations((prev) => {
      const next = { ...prev };
      delete next[gameId];
      try {
        localStorage.setItem(STORAGE_BETAS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleDirectInstall = async () => {
    const accepted = await install();
    if (!accepted && !isInstallable) {
      setShowInstallGuide(true);
    }
  };

  const handleChangeTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[#F5F7FA] text-[#0F172A] transition-colors duration-200 dark:bg-[#090B10] dark:text-[#F1F5F9]">
      {/* Compact Non-Sticky Top Brand Header (keeps sticky chrome strictly under 15% mobile viewport cap) */}
      <header className="pt-safe border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-white/[0.06] dark:bg-[#090B10]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => handleChangeTab('store')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B0E17] border border-blue-500/25 shadow-xs">
              <svg className="h-5 w-5" viewBox="0 0 512 512" fill="none" aria-hidden="true">
                <path d="M148 128H206V228H306V128H364V384H306V282H206V384H148V128Z" fill="#F8FAFC" />
                <path d="M206 228H306V282H206V228Z" fill="#3B82F6" />
              </svg>
            </span>
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
              Heiness Company
            </span>
          </button>

          {!isInstalled && (
            <button
              type="button"
              onClick={isInstallable ? handleDirectInstall : () => setShowInstallGuide(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isInstallable ? t.header.installApp : t.header.installGuide}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Scrollable Content Area (generous bottom padding for floating glassmorphic nav bar) */}
      <main className="mx-auto max-w-6xl px-4 pb-28 pt-5 sm:px-6 sm:pt-7 lg:px-8">
        <OfflineBanner message={t.settings.offlineNotice} />

        <AnimatePresence mode="wait">
          {activeTab === 'store' && (
            <motion.div
              key="store"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <StoreTab
                games={GAMES}
                language={language}
                t={t}
                onSelectGame={setSelectedGame}
              />
            </motion.div>
          )}

          {activeTab === 'betas' && (
            <motion.div
              key="betas"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <BetasTab
                betas={BETA_GAMES}
                registrations={betaRegistrations}
                language={language}
                t={t}
                onSaveRegistration={handleSaveBetaRegistration}
                onRemoveRegistration={handleRemoveBetaRegistration}
              />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <SettingsTab
                isDark={isDark}
                onToggleTheme={() => setIsDark((prev) => !prev)}
                notificationsEnabled={notificationsEnabled}
                onToggleNotifications={handleToggleNotifications}
                language={language}
                onChangeLanguage={setLanguage}
                isInstallable={isInstallable}
                isInstalled={isInstalled}
                onDirectInstall={handleDirectInstall}
                onOpenInstallGuide={() => setShowInstallGuide(true)}
                totalGamesCount={GAMES.length}
                t={t}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Fixed Floating Glassmorphic Bottom Navigation Bar */}
      <BottomNav activeTab={activeTab} onChangeTab={handleChangeTab} t={t} />

      {/* Game Detail Modal / Bottom Sheet */}
      <GameDetailModal
        game={selectedGame}
        language={language}
        t={t}
        onClose={() => setSelectedGame(null)}
        onToast={showToast}
      />

      {/* PWA Installation Guide Modal (Android & iOS) */}
      <InstallGuideModal
        open={showInstallGuide}
        defaultIOS={isIOS}
        isInstallable={isInstallable}
        onDirectInstall={handleDirectInstall}
        onClose={() => setShowInstallGuide(false)}
        t={t}
      />

      {/* Non-intrusive Action Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed inset-x-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] z-50 flex justify-center"
          >
            <div className="max-w-md rounded-2xl border border-slate-200/80 bg-slate-900/95 px-4 py-2.5 text-center text-xs font-medium text-white shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-white/95 dark:text-slate-950">
              {toastMessage}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
