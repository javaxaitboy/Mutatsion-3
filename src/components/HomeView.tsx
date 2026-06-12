import React, { useEffect, useState } from 'react';
import { fetchAllCountries } from '../lib/api';
import { Country, TranslationDictionary } from '../types';
import CountriesClient from './CountriesClient';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';

interface HomeViewProps {
  favorites: string[];
  onToggleFavorite: (cca3: string) => void;
  onSelectCountry: (cca3: string) => void;
  lang: TranslationDictionary;
}

export default function HomeView({
  favorites,
  onToggleFavorite,
  onSelectCountry,
  lang,
}: HomeViewProps) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchAllCountries();
      setCountries(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load countries');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="py-12" id="home-view-loading-wrapper">
        <Loading message={lang.loading} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12" id="home-view-error-wrapper">
        <ErrorMessage message={lang.errorLoading} onRetry={loadData} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in" id="home-view-container">
      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-2 py-4">
        <h1 className="text-3xl md:text-5xl font-sans font-black text-slate-900 dark:text-slate-100 tracking-tight leading-none">
          {lang.homeTitle}
        </h1>
        <p className="font-sans text-sm md:text-base text-slate-500 dark:text-slate-400 font-normal leading-relaxed">
          {lang.homeSubtitle}
        </p>
      </div>

      {/* Main interactive grid hub */}
      <CountriesClient
        countries={countries}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        onSelectCountry={onSelectCountry}
        lang={lang}
      />
    </div>
  );
}
