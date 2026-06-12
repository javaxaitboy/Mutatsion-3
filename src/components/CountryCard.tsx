import React from 'react';
import { motion } from 'motion/react';
import { Users, Globe, Landmark, Eye } from 'lucide-react';
import { Country, TranslationDictionary } from '../types';
import { formatNumber } from '../utils/formatters';
import FavoriteButton from './FavoriteButton';

interface CountryCardProps {
  key?: React.Key;
  country: Country;
  isFav: boolean;
  onToggleFavorite: (cca3: string) => void;
  onSelect: (cca3: string) => void;
  lang: TranslationDictionary;
}

export default function CountryCard({
  country,
  isFav,
  onToggleFavorite,
  onSelect,
  lang,
}: CountryCardProps) {
  const { flags, name, population, region, capital, cca3 } = country;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card navigation Click handler
    onToggleFavorite(cca3);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, boxShadow: '0 8px 20px -6px rgba(0, 0, 0, 0.08)' }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl overflow-hidden cursor-pointer shadow-sm flex flex-col group relative"
      onClick={() => onSelect(cca3)}
      id={`country-card-${cca3.toLowerCase()}`}
    >
      {/* Flag Container */}
      <div className="relative h-40 bg-slate-100 dark:bg-slate-900 overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent z-1"></div>
        <img
          src={flags.png || flags.svg}
          alt={flags.alt || `${name.common} flag`}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-105"
        />
        {/* Favorite circle overlays */}
        <div className="absolute top-3 right-3 z-10">
          <FavoriteButton isFav={isFav} onToggle={handleToggle} />
        </div>
      </div>

      {/* Info Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition-colors duration-150 line-clamp-1 mb-1 leading-snug">
            {name.common}
          </h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-4">
            {region} • {country.subregion || country.continents?.[0] || 'Dunyo'}
          </p>

          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-450 font-medium">{lang.population}:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{formatNumber(population)}</span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-450 font-medium">{lang.capital}:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[140px]">
                {capital && capital.length > 0 ? capital[0] : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Button at bottom */}
        <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between text-slate-400 group-hover:text-indigo-600 transition-colors">
          <span className="text-[10px] font-mono text-slate-300 uppercase">
            {cca3}
          </span>
          <span className="text-xs font-sans font-extrabold uppercase tracking-wider inline-flex items-center gap-1">
            Batafsil
            <Eye className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
