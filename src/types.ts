export type TabId = 'store' | 'betas' | 'settings';

export type Language = 'pt' | 'en' | 'es';

export type GenreKey = 'all' | 'action' | 'adventure' | 'racing' | 'strategy' | 'casual';

export type Platform = 'Android' | 'iOS' | 'PC';

export type BetaStatus = 'open' | 'limited' | 'soon';

export type BetaOS = 'Android' | 'iOS';

export interface LocalizedText {
  pt: string;
  en: string;
  es: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  caption: LocalizedText;
  focalClass: string;
}

export interface Game {
  id: string;
  title: string;
  genre: Exclude<GenreKey, 'all'>;
  rating: number;
  reviewCount: string;
  price: LocalizedText;
  isFree: boolean;
  featured?: boolean;
  featuredSubtitle?: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  platforms: Platform[];
  size: string;
  releaseYear: string;
  ageRating: string;
  players: LocalizedText;
  coverImage: string;
  accentColor: string;
  gallery: GalleryItem[];
}

export interface BetaGame {
  id: string;
  title: string;
  codename?: string;
  genre: Exclude<GenreKey, 'all'>;
  status: BetaStatus;
  platforms: Platform[];
  buildVersion: string;
  slotsText: LocalizedText;
  summary: LocalizedText;
  testFocus: LocalizedText;
  coverImage?: string;
  accentFrom: string;
  accentTo: string;
}

export interface BetaRegistration {
  gameId: string;
  name: string;
  email: string;
  os: BetaOS;
  registeredAt: string;
  confirmationCode: string;
}
