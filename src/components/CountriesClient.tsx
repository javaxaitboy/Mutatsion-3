import React, { useState, useMemo } from 'react';
import { Country, TranslationDictionary } from '../types';
import SearchBar from './SearchBar';
import RegionFilter from './RegionFilter';
import SortDropdown, { SortOption } from './SortDropdown';
import CountryCard from './CountryCard';
import { useDebounce } from '../hooks/useDebounce';
import { Globe, Users, TrendingUp } from 'lucide-react';
import { formatNumber } from '../utils/formatters';

interface CountriesClientProps {
  countries: Country[];
  favorites: string[];
  onToggleFavorite: (cca3: string) => void;
  onSelectCountry: (cca3: string) => void;
  lang: TranslationDictionary;
}

export default function CountriesClient({
  countries,
  favorites,
  onToggleFavorite,
  onSelectCountry,
  lang,
}: CountriesClientProps) {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('ALL');
  const [sort, setSort] = useState<SortOption>('NAME_ASC');
  const [visibleCount, setVisibleCount] = useState(12);

  const debouncedSearch = useDebounce(search, 250);

  // Extract unique regions for the continental filter pills
  const availableRegions = useMemo(() => {
    const list = countries.map((c) => c.region).filter(Boolean);
    return Array.from(new Set(list)).sort();
  }, [countries]);

  // Compute filtered/sorted countries
  const filteredAndSorted = useMemo(() => {
    let result = [...countries];

    // Filter by search query (name, official name, capital)
    if (debouncedSearch.trim()) {
      const q = debouncedSearch.toLowerCase().trim();
      result = result.filter((c) => {
        const commonName = c.name?.common?.toLowerCase() || '';
        const officialName = c.name?.official?.toLowerCase() || '';
        const capitalName = c.capital ? c.capital.join(' ').toLowerCase() : '';
        const regionName = c.region?.toLowerCase() || '';
        return (
          commonName.includes(q) ||
          officialName.includes(q) ||
          capitalName.includes(q) ||
          regionName.includes(q)
        );
      });
    }

    // Filter by Continent Region selection
    if (region && region !== 'ALL') {
      result = result.filter((c) => c.region === region);
    }

    // Apply Sorting logic
    result.sort((a, b) => {
      switch (sort) {
        case 'NAME_ASC':
          return (a.name.common || '').localeCompare(b.name.common || '');
        case 'NAME_DESC':
          return (b.name.common || '').localeCompare(a.name.common || '');
        case 'POP_DESC':
          return b.population - a.population;
        case 'POP_ASC':
          return a.population - b.population;
        case 'AREA_DESC':
          return (b.area || 0) - (a.area || 0);
        default:
          return 0;
      }
    });

    return result;
  }, [countries, debouncedSearch, region, sort]);

  // Global key statistics for visual card metrics
  const stats = useMemo(() => {
    const totalSelected = filteredAndSorted.length;
    const totalPopulation = filteredAndSorted.reduce((acc, c) => acc + (c.population || 0), 0);
    const averageArea = totalSelected > 0 
      ? Math.round(filteredAndSorted.reduce((acc, c) => acc + (c.area || 0), 0) / totalSelected)
      : 0;

    return { totalSelected, totalPopulation, averageArea };
  }, [filteredAndSorted]);

  const currentlyVisible = useMemo(() => {
    return filteredAndSorted.slice(0, visibleCount);
  }, [filteredAndSorted, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  const sortOptions = [
    { value: 'NAME_ASC' as SortOption, label: lang.sortNameAsc },
    { value: 'NAME_DESC' as SortOption, label: lang.sortNameDesc },
    { value: 'POP_DESC' as SortOption, label: lang.sortPopDesc },
    { value: 'POP_ASC' as SortOption, label: lang.sortPopAsc },
    { value: 'AREA_DESC' as SortOption, label: lang.sortAreaDesc },
  ];

  return (
    <div className="space-y-8" id="countries-hub-root">
      {/* Search and Filters Bento Grid */}
      <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-3xl border border-slate-100 dark:border-slate-850 space-y-6">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <SearchBar
            value={search}
            onChange={(val) => {
              setSearch(val);
              setVisibleCount(12); // reset results count when typing
            }}
            placeholder={lang.searchPlaceholder}
          />

          <SortDropdown
            value={sort}
            onChange={(opt) => setSort(opt)}
            options={sortOptions}
            label={lang.sortBy}
          />
        </div>

        <div className="pt-2 border-t border-slate-150/50 dark:border-slate-800/80 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <span className="text-sm font-sans font-semibold text-slate-500 uppercase tracking-widest leading-none">
            {lang.filterByRegion}:
          </span>
          <RegionFilter
            selectedRegion={region}
            onSelectRegion={(reg) => {
              setRegion(reg);
              setVisibleCount(12); // reset results count
            }}
            regions={availableRegions}
            placeholder={lang.filterByRegion}
            allLabel={lang.allRegions}
          />
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="filtered-metric-cards">
        <div className="p-5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl shadow-2xs flex items-center gap-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-xl">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{lang.totalCountries}</p>
            <p className="text-xl font-bold font-sans text-slate-800 dark:text-slate-100">{stats.totalSelected}</p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl shadow-2xs flex items-center gap-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 rounded-xl">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Jami Aholi (Sariq)</p>
            <p className="text-xl font-bold font-sans text-slate-800 dark:text-slate-100">{formatNumber(stats.totalPopulation)}</p>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-900 rounded-2xl shadow-2xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">O'rtacha maydon</p>
            <p className="text-xl font-bold font-sans text-slate-800 dark:text-slate-100">{formatNumber(stats.averageArea)} km²</p>
          </div>
        </div>
      </div>

      {/* Grid List */}
      {currentlyVisible.length > 0 ? (
        <div className="space-y-10">
          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            id="countries-card-grid"
          >
            {currentlyVisible.map((country) => (
              <CountryCard
                key={country.cca3}
                country={country}
                isFav={favorites.includes(country.cca3.toUpperCase())}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectCountry}
                lang={lang}
              />
            ))}
          </div>

          {filteredAndSorted.length > visibleCount && (
            <div className="text-center py-4" id="load-more-section">
              <button
                onClick={handleLoadMore}
                className="px-8 py-3.5 bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-sans font-semibold text-sm rounded-2xl shadow-xs transition-all duration-150 transform active:scale-97 cursor-pointer focus:outline-hidden"
              >
                Ko'proq yuklash ({filteredAndSorted.length - visibleCount} qoldi)
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-950 rounded-3xl border border-dashed border-slate-200 dark:border-slate-850" id="countries-not-found-banner">
          <p className="font-sans text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Hech qanday mamlakat topilmadi
          </p>
          <p className="text-sm text-slate-400">
            Qidiruv mezonlarini o'zgartirib ko'ring yoki mintaqani yangilang.
          </p>
        </div>
      )}
    </div>
  );
}
