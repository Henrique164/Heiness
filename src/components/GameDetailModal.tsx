import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Download, Monitor, Share2, Smartphone, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { TranslationDict } from '../i18n';
import type { Game, Language, Platform } from '../types';
import { MediaImage } from './MediaImage';

interface GameDetailModalProps {
  game: Game | null;
  language: Language;
  t: TranslationDict;
  onClose: () => void;
  onToast: (message: string) => void;
}

export const GameDetailModal: React.FC<GameDetailModalProps> = ({
  game,
  language,
  t,
  onClose,
  onToast,
}) => {
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('Android');
  const [downloadState, setDownloadState] = useState<'idle' | 'preparing' | 'ready'>('idle');

  useEffect(() => {
    if (!game) return;
    setSelectedGalleryIdx(0);
    setSelectedPlatform(game.platforms[0] ?? 'Android');
    setDownloadState('idle');

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [game, onClose]);

  const handleDownloadAction = () => {
    if (downloadState !== 'idle') return;
    setDownloadState('preparing');
    window.setTimeout(() => {
      setDownloadState('ready');
      onToast(`${game?.title} (${selectedPlatform}) — ${t.detail.downloadStarted}`);
    }, 850);
  };

  const handleShare = async () => {
    if (!game) return;
    const shareData = {
      title: `${game.title} — Heiness Company`,
      text: game.tagline[language],
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        onToast(t.detail.copiedLink);
      }
    } catch {
      // User dismissed share sheet
    }
  };

  const activeSlide = game?.gallery[selectedGalleryIdx] ?? game?.gallery[0];

  return (
    <AnimatePresence>
      {game && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="game-detail-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Sheet / Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[28px] border border-slate-200/80 bg-white shadow-2xl dark:border-white/[0.10] dark:bg-[#11141D] sm:rounded-3xl"
          >
            {/* Mobile Drag Handle */}
            <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
              <div className="h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            {/* Close & Share Floating Controls */}
            <div className="flex items-center justify-between px-5 pb-3 pt-2 sm:px-6 sm:pt-5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>{t.store.genres[game.genre]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{game.releaseYear}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono font-semibold tabular-nums text-amber-600 dark:text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  {game.rating.toFixed(1)} ({game.reviewCount})
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label={t.detail.share}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <Share2 className="h-[18px] w-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.detail.close}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900 dark:bg-white/[0.08] dark:text-slate-300 dark:hover:bg-white/15 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 pb-6 sm:px-6">
              <div className="space-y-6">
                {/* Title & Price */}
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="game-detail-title"
                    className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
                  >
                    {game.title}
                  </h2>
                  <span className="font-mono text-base font-semibold tabular-nums text-blue-600 dark:text-blue-400">
                    {game.price[language]}
                  </span>
                </div>

                {/* Main Gallery Viewer */}
                {activeSlide && (
                  <div className="space-y-3">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-950">
                      <MediaImage
                        src={activeSlide.image}
                        alt={activeSlide.caption[language]}
                        titleFallback={game.title}
                        className={`h-full w-full object-cover transition-transform duration-300 ${activeSlide.focalClass}`}
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pb-3 pt-8">
                        <p className="text-xs font-medium text-slate-200">
                          {activeSlide.caption[language]}
                        </p>
                      </div>
                    </div>

                    {/* Gallery Thumbnails */}
                    <div className="grid grid-cols-3 gap-2.5" role="list" aria-label={t.detail.gallery}>
                      {game.gallery.map((slide, idx) => {
                        const isSelected = idx === selectedGalleryIdx;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => setSelectedGalleryIdx(idx)}
                            className={`relative aspect-video overflow-hidden rounded-xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                              isSelected
                                ? 'ring-2 ring-blue-600 ring-offset-2 ring-offset-white dark:ring-blue-500 dark:ring-offset-[#11141D]'
                                : 'opacity-65 hover:opacity-100'
                            }`}
                          >
                            <MediaImage
                              src={slide.image}
                              alt={slide.caption[language]}
                              titleFallback={game.title}
                              className={`h-full w-full object-cover ${slide.focalClass}`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Technical Specs Row */}
                <div className="grid grid-cols-2 gap-3 border-y border-slate-200/80 py-4 dark:border-white/[0.08] sm:grid-cols-4">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.detail.size}</div>
                    <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {game.size}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.detail.age}</div>
                    <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                      {game.ageRating}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.detail.players}</div>
                    <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {game.players[language]}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.detail.platforms}</div>
                    <div className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {game.platforms.join(' · ')}
                    </div>
                  </div>
                </div>

                {/* Synopsis */}
                <div className="space-y-2">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {t.detail.about}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                    {game.description[language]}
                  </p>
                </div>

                {/* Highlights */}
                <div className="space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {t.detail.highlights}
                  </h3>
                  <ul className="space-y-2">
                    {game.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                        <span>{item[language]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Platform Selector before Download */}
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.detail.choosePlatform}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {game.platforms.map((platform) => {
                      const active = selectedPlatform === platform;
                      return (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => {
                            setSelectedPlatform(platform);
                            setDownloadState('idle');
                          }}
                          className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                            active
                              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.08]'
                          }`}
                        >
                          {platform === 'PC' ? (
                            <Monitor className="h-4 w-4" />
                          ) : (
                            <Smartphone className="h-4 w-4" />
                          )}
                          <span>{platform}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Sheet Footer CTA */}
            <div className="border-t border-slate-200/80 bg-white/95 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md dark:border-white/[0.08] dark:bg-[#11141D]/95 sm:px-6">
              <button
                type="button"
                onClick={handleDownloadAction}
                disabled={downloadState === 'preparing'}
                className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold text-white transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  downloadState === 'ready'
                    ? 'bg-emerald-600 hover:bg-emerald-500'
                    : 'bg-blue-600 hover:bg-blue-500 disabled:opacity-75'
                }`}
              >
                {downloadState === 'ready' ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    <span>{t.detail.downloadStarted}</span>
                  </>
                ) : downloadState === 'preparing' ? (
                  <span>{t.detail.launchPreparing}</span>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    <span>
                      {t.detail.downloadOrPlay} · {selectedPlatform}
                    </span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
