import React, { useEffect, useState } from 'react';
import { Country, TranslationDictionary } from '../types';
import { fetchAllCountries } from '../lib/api';
import CountryCard from './CountryCard';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';
import { ArrowLeft, Heart, Sparkles } from 'lucide-react';

interface FavoritesViewProps {
  favorites: string[];
  onToggleFavorite: (cca3: string) => void;
  onSelectCountry: (cca3: string) => void;
  onBack: () => void;
  lang: TranslationDictionary;
}

export default function FavoritesView({
  favorites,
  onToggleFavorite,
  onSelectCountry,
  onBack,
  lang,
}: FavoritesViewProps) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const all = await fetchAllCountries();
      setCountries(all);
    } catch (err: any) {
      setError(err?.message || 'Failed to check countries');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const favoriteCountries = React.useMemo(() => {
    const list = favorites.map(fav => fav.toUpperCase());
    return countries.filter((c) => list.includes(c.cca3.toUpperCase()));
  }, [countries, favorites]);

  if (isLoading) {
    return (
      <div className="py-12" id="favorites-loading-spinner">
        <Loading message={lang.loading} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12" id="favorites-error-message">
        <ErrorMessage message={lang.errorLoading} onRetry={loadData} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in" id="favorites-view-wrapper">
      {/* Back button */}
      <div className="flex items-center justify-between" id="favorites-header-bar">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-slate-500 hover:text-slate-800 transition-colors focus:outline-hidden cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang.backToHome}
        </button>

        <span className="text-xs font-mono bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase">
          {favoriteCountries.length} {lang.favorites.toLowerCase()}
        </span>
      </div>

      {/* Hero Header */}
      <div className="text-center max-w-xl mx-auto space-y-3 py-2">
        <div className="inline-flex bg-rose-50 p-3 rounded-full text-rose-500 mb-2">
          <Heart className="w-8 h-8 fill-current" />
        </div>
        <h1 className="text-3xl md:text-4xl font-sans font-black text-slate-900 tracking-tight leading-none">
          {lang.favoritesTitle}
        </h1>
        <p className="font-sans text-sm text-slate-500 leading-relaxed font-normal">
          {lang.favoritesSubtitle}
        </p>
      </div>

      {favoriteCountries.length > 0 ? (
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          id="favorite-countries-grid"
        >
          {favoriteCountries.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
              isFav={true}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelectCountry}
              lang={lang}
            />
          ))}
        </div>
      ) : (
        <div 
          className="text-center py-16 px-6 bg-white border border-slate-100 rounded-3xl max-w-md mx-auto space-y-5"
          id="favorites-empty-panel"
        >
          <div className="p-3 bg-amber-50 rounded-full inline-flex text-amber-500">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <p className="font-sans font-bold text-slate-800 text-lg">
              Ro'yxat bo'sh
            </p>
            <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-normal">
              {lang.noFavorites}
            </p>
          </div>
          <button
            onClick={onBack}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-sans font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            Mamlakatlarni ko'rish
          </button>
        </div>
      )}
    </div>
  );
}
