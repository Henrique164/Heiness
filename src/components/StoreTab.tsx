import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { TranslationDict } from '../i18n';
import type { Game, GenreKey, Language } from '../types';
import { MediaImage } from './MediaImage';

interface StoreTabProps {
  games: Game[];
  language: Language;
  t: TranslationDict;
  onSelectGame: (game: Game) => void;
}

const GENRE_ORDER: GenreKey[] = ['all', 'action', 'adventure', 'racing', 'strategy', 'casual'];

export const StoreTab: React.FC<StoreTabProps> = ({
  games,
  language,
  t,
  onSelectGame,
}) => {
  const featuredGames = useMemo(() => games.filter((g) => g.featured), [games]);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState<GenreKey>('all');
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused || featuredGames.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % featuredGames.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, featuredGames.length]);

  const currentSlide = featuredGames[slideIndex] ?? featuredGames[0];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + featuredGames.length) % featuredGames.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % featuredGames.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsPaused(false);
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handlePrev();
      else handleNext();
    }
    touchStartX.current = null;
  };

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return games.filter((game) => {
      const matchesGenre = activeGenre === 'all' || game.genre === activeGenre;
      if (!matchesGenre) return false;
      if (!query) return true;
      const genreName = t.store.genres[game.genre].toLowerCase();
      return (
        game.title.toLowerCase().includes(query) ||
        game.tagline[language].toLowerCase().includes(query) ||
        game.description[language].toLowerCase().includes(query) ||
        genreName.includes(query)
      );
    });
  }, [games, searchQuery, activeGenre, language, t.store.genres]);

  return (
    <div className="space-y-7">
      {/* Featured Launch Carousel */}
      {currentSlide && (
        <section
          aria-label={t.store.featuredKicker}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden rounded-3xl bg-[#0F131C] shadow-sm dark:shadow-none"
        >
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/8] lg:aspect-[21/9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0.25, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2, scale: 0.99 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <MediaImage
                  src={currentSlide.coverImage}
                  alt={currentSlide.title}
                  titleFallback={currentSlide.title}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Measured contrast scrim for WCAG AA legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/95 via-[#080A0F]/55 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080A0F]/80 via-[#080A0F]/25 to-transparent sm:w-4/5" />

            {/* Desktop Carousel Controls */}
            {featuredGames.length > 1 && (
              <div className="absolute right-4 top-4 z-20 hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Slide anterior"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximo slide"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-colors hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}

            {/* Carousel Overlay Copy */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5 sm:p-7 lg:p-9">
              <div className="max-w-xl space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                  <span className="text-blue-400 font-semibold">{t.store.featuredKicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.store.genres[currentSlide.genre]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                    {currentSlide.rating.toFixed(1)}
                  </span>
                </div>

                <h1 className="font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-3xl lg:text-4xl">
                  {currentSlide.title}
                </h1>

                <p className="line-clamp-2 text-sm leading-relaxed text-slate-200/90 sm:text-[15px]">
                  {currentSlide.featuredSubtitle?.[language] ?? currentSlide.tagline[language]}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectGame(currentSlide)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-500 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
                  >
                    {t.store.playNow}
                  </button>

                  {/* Slide Indicators */}
                  <div className="flex items-center gap-2" role="tablist" aria-label="Slides em destaque">
                    {featuredGames.map((fg, idx) => {
                      const active = idx === slideIndex;
                      return (
                        <button
                          key={fg.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={fg.title}
                          onClick={() => setSlideIndex(idx)}
                          className="flex h-7 items-center px-1 focus-visible:outline-none"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-200 ${
                              active ? 'w-6 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Search & Genre Filters */}
      <section className="space-y-3.5" aria-label="Busca e filtros">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.store.searchPlaceholder}
            aria-label={t.store.searchPlaceholder}
            className="h-12 w-full rounded-2xl border border-slate-200/90 bg-white pl-11 pr-11 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-white/[0.08] dark:bg-[#131620] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t.store.clearSearch}
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Interactive Genre Filter Buttons */}
        <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0">
          {GENRE_ORDER.map((genre) => {
            const isSelected = activeGenre === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setActiveGenre(genre)}
                className={`min-h-[40px] rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                    : 'border border-slate-200/90 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.08] dark:bg-[#131620] dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white'
                }`}
              >
                {t.store.genres[genre]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Catalog Section */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl">
            {t.store.catalogTitle}
          </h2>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            {t.store.gamesFound(filteredGames.length)}
          </span>
        </div>

        {filteredGames.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-white px-6 py-14 text-center dark:border-white/[0.08] dark:bg-[#131620]">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.store.emptyTitle}
            </h3>
            <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              {t.store.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveGenre('all');
              }}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              {t.store.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGames.map((game) => (
              <article
                key={game.id}
                onClick={() => onSelectGame(game)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white transition-transform duration-200 hover:-translate-y-0.5 dark:border-white/[0.08] dark:bg-[#131620]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                  <MediaImage
                    src={game.coverImage}
                    alt={game.title}
                    titleFallback={game.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{t.store.genres[game.genre]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 font-mono font-medium tabular-nums text-amber-600 dark:text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      {game.rating.toFixed(1)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-medium tabular-nums text-slate-700 dark:text-slate-300">
                      {game.price[language]}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    {game.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {game.tagline[language]}
                  </p>

                  <div className="mt-4 pt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectGame(game);
                      }}
                      className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:bg-blue-600 hover:text-white active:scale-[0.98] dark:bg-white/[0.07] dark:text-slate-100 dark:hover:bg-blue-600 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 whitespace-nowrap"
                    >
                      {t.store.viewDetails}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
