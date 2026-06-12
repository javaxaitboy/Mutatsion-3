export interface Country {
  name: {
    common: string;
    official: string;
    nativeName?: Record<string, { official: string; common: string }>;
  };
  cca2: string;
  cca3: string;
  capital?: string[];
  region: string;
  subregion?: string;
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol?: string }>;
  population: number;
  area: number;
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
  maps?: {
    googleMaps: string;
  };
  borders?: string[];
  coatOfArms?: {
    png?: string;
    svg?: string;
  };
  tld?: string[];
  car?: {
    signs?: string[];
    side: string;
  };
  timezones?: string[];
  continents?: string[];
}

export type LanguageCode = 'uz' | 'en' | 'ru';

export interface TranslationDictionary {
  appName: string;
  searchPlaceholder: string;
  allRegions: string;
  filterByRegion: string;
  sortBy: string;
  sortNameAsc: string;
  sortNameDesc: string;
  sortPopDesc: string;
  sortPopAsc: string;
  sortAreaDesc: string;
  favorites: string;
  noFavorites: string;
  backToHome: string;
  population: string;
  region: string;
  capital: string;
  area: string;
  subregion: string;
  nativeName: string;
  topLevelDomain: string;
  currencies: string;
  languages: string;
  borderCountries: string;
  noBorders: string;
  viewOnMap: string;
  loading: string;
  errorLoading: string;
  favoritesTitle: string;
  favoritesSubtitle: string;
  homeTitle: string;
  homeSubtitle: string;
  totalCountries: string;
  favoriteRemoved: string;
  favoriteAdded: string;
  notFoundTitle: string;
  notFoundDesc: string;
  carSide: string;
  timezone: string;
  coatOfArmsText: string;
}
