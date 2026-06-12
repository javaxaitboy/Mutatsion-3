import React, { useEffect, useState } from 'react';
import { fetchCountryByCode, getBorderNamesByCodes } from '../lib/api';
import { Country, TranslationDictionary } from '../types';
import Loading from './Loading';
import ErrorMessage from './ErrorMessage';
import StatCard from './StatCard';
import BorderCountry from './BorderCountry';
import { 
  ArrowLeft, Users, Navigation, Compass, MapPin, 
  Coins, MessageSquare, CompassIcon, Globe, Heart, 
  Map, Milestone, Clock, Eye 
} from 'lucide-react';
import { formatNumber, formatArea, formatList } from '../utils/formatters';

interface CountryDetailsViewProps {
  cca3: string;
  onBack: () => void;
  onNavigateToCountry: (code: string) => void;
  favorites: string[];
  onToggleFavorite: (cca3: string) => void;
  lang: TranslationDictionary;
}

export default function CountryDetailsView({
  cca3,
  onBack,
  onNavigateToCountry,
  favorites,
  onToggleFavorite,
  lang,
}: CountryDetailsViewProps) {
  const [country, setCountry] = useState<Country | null>(null);
  const [borderNames, setBorderNames] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadSingleCountry = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedCountry = await fetchCountryByCode(cca3);
        if (!active) return;
        setCountry(fetchedCountry);

        // Fetch display names for neighboring border codes if they exist
        if (fetchedCountry.borders && fetchedCountry.borders.length > 0) {
          const resolvedMapping = await getBorderNamesByCodes(fetchedCountry.borders);
          if (!active) return;
          setBorderNames(resolvedMapping);
        } else {
          setBorderNames({});
        }
      } catch (err: any) {
        if (!active) return;
        setError(err?.message || 'Failed to fetch country details');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadSingleCountry();

    return () => {
      active = false;
    };
  }, [cca3]);

  if (isLoading) {
    return (
      <div className="py-12" id="detail-view-loading-panel">
        <Loading message={lang.loading} />
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="py-12" id="detail-view-error-panel">
        <ErrorMessage message={lang.errorLoading} onRetry={onBack} retryText={lang.backToHome} />
      </div>
    );
  }

  const {
    name, flags, population, region, subregion, capital,
    currencies, languages, tld, car, timezones, maps, coatOfArms, area
  } = country;

  const isFav = favorites.includes(cca3.toUpperCase());

  // Get localized currencies
  const currencyString = currencies
    ? Object.entries(currencies)
        .map(([code, cur]: [string, any]) => `${cur.name} (${code}) ${cur.symbol ? `'${cur.symbol}'` : ''}`)
        .join(', ')
    : '—';

  // Get speaking languages list
  const languageString = languages
    ? Object.values(languages).join(', ')
    : '—';

  // Get TLDs
  const tldString = tld ? tld.join(', ') : '—';

  // Get Timezone list
  const timezoneString = timezones ? timezones.slice(0, 3).join(', ') : '—';

  return (
    <div className="space-y-8 animate-fade-in" id={`country-details-${cca3.toLowerCase()}`}>
      {/* Navigation Top Row */}
      <div className="flex items-center justify-between" id="detail-view-header-menu">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer focus:outline-hidden"
        >
          <ArrowLeft className="w-4 h-4" />
          {lang.backToHome}
        </button>

        {/* Action Button: Favorite */}
        <button
          onClick={() => onToggleFavorite(cca3)}
          className={`px-4 py-2 text-sm font-sans font-bold inline-flex items-center gap-2 rounded-xl transition-all border cursor-pointer ${
            isFav
              ? 'bg-rose-50 border-rose-100 text-rose-600 hover:bg-rose-100'
              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
          {isFav ? lang.favorites : 'Sevimlilarga qo\'shish'}
        </button>
      </div>

      {/* Main Grid: Flags, Heraldry and Nation naming */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="country-primary-media-grid">
        {/* Flags and Coat of Arms Section */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-100 dark:bg-slate-950 rounded-3xl border border-slate-200/50 dark:border-slate-800 p-4 shadow-sm relative group overflow-hidden">
            <img
              src={flags.svg || flags.png}
              alt={flags.alt || `${name.common} flag`}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[360px] rounded-2xl object-contain mx-auto shadow-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* National Coat of Arms */}
            {coatOfArms?.svg || coatOfArms?.png ? (
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col items-center justify-center space-y-3.5 text-center">
                <img
                  src={coatOfArms.svg || coatOfArms.png}
                  alt={`${name.common} coat of arms`}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 object-contain"
                />
                <span className="text-xs font-sans font-bold text-slate-400 uppercase tracking-widest">
                  {lang.coatOfArmsText}
                </span>
              </div>
            ) : (
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-center flex items-center justify-center text-slate-300 font-sans text-xs italic">
                Gerb mavjud emas
              </div>
            )}

            {/* Google Maps External Launch widget */}
            {maps?.googleMaps && (
              <div className="bg-slate-50 dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col items-center justify-center space-y-3.5 text-center">
                <div className="bg-amber-100/60 p-3 rounded-full text-amber-600">
                  <Map className="w-7 h-7" />
                </div>
                <a
                  href={maps.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-sans font-bold text-amber-600 hover:text-amber-800 underline uppercase tracking-widest cursor-pointer"
                >
                  {lang.viewOnMap}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Text descriptions, primary info details */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <h1 className="text-3xl md:text-5xl font-sans font-black text-slate-900 dark:text-slate-100 tracking-tight mb-2 leading-none">
              {name.common}
            </h1>
            <p className="text-sm md:text-base font-sans text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
              {name.official}
            </p>
          </div>

          {/* Core StatCards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatCard
              icon={<Users className="w-5 h-5 text-indigo-500" />}
              title={lang.population}
              value={formatNumber(population)}
              colorClass="bg-indigo-50/40 border-indigo-100/50 text-indigo-950 dark:bg-indigo-950/10 dark:border-indigo-900/30 dark:text-indigo-200"
            />

            <StatCard
              icon={<Compass className="w-5 h-5 text-emerald-500" />}
              title={lang.area}
              value={formatArea(area)}
              colorClass="bg-emerald-50/40 border-emerald-100/50 text-emerald-950 dark:bg-emerald-950/10 dark:border-emerald-900/30 dark:text-emerald-200"
            />

            <StatCard
              icon={<CompassIcon className="w-5 h-5 text-blue-500" />}
              title={lang.region}
              value={region}
              subtitle={subregion || ''}
              colorClass="bg-blue-50/40 border-blue-100/50 text-blue-950 dark:bg-blue-950/10 dark:border-blue-900/30 dark:text-blue-200"
            />

            <StatCard
              icon={<MapPin className="w-5 h-5 text-amber-500" />}
              title={lang.capital}
              value={capital && capital.length > 0 ? capital[0] : '—'}
              colorClass="bg-amber-50/40 border-amber-100/50 text-amber-950 dark:bg-amber-950/10 dark:border-amber-900/30 dark:text-amber-200"
            />

            <StatCard
              icon={<Coins className="w-5 h-5 text-rose-500" />}
              title={lang.currencies}
              value={currencyString}
              colorClass="bg-rose-50/40 border-rose-100/50 text-rose-950 dark:bg-rose-950/10 dark:border-rose-900/30 dark:text-rose-200"
            />

            <StatCard
              icon={<MessageSquare className="w-5 h-5 text-purple-500" />}
              title={lang.languages}
              value={languageString}
              colorClass="bg-purple-50/40 border-purple-100/50 text-purple-950 dark:bg-purple-950/10 dark:border-purple-900/30 dark:text-purple-200"
            />

            <StatCard
              icon={<Clock className="w-5 h-5 text-teal-500" />}
              title={lang.timezone}
              value={timezoneString}
              colorClass="bg-teal-50/40 border-teal-100/50 text-teal-950 dark:bg-teal-950/10 dark:border-teal-900/30 dark:text-teal-200"
            />

            <StatCard
              icon={<Milestone className="w-5 h-5 text-slate-500" />}
              title={lang.carSide}
              value={car?.side ? car.side.toUpperCase() : 'RIGHT'}
              colorClass="bg-slate-50 border-slate-100 text-slate-950 dark:bg-slate-950/10 dark:border-slate-900/30 dark:text-slate-200"
            />
          </div>

          {/* Border Countries Section */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-850 space-y-3.5">
            <h3 className="font-sans font-bold text-slate-900 dark:text-slate-100 text-sm md:text-base uppercase tracking-wider">
              {lang.borderCountries}
            </h3>

            {country.borders && country.borders.length > 0 ? (
              <div className="flex flex-wrap gap-2.5" id="borders-links-container">
                {country.borders.map((bCode) => {
                  const bName = borderNames[bCode.toUpperCase()] || bCode;
                  return (
                    <BorderCountry
                      key={bCode}
                      code={bCode}
                      name={bName}
                      onClick={() => onNavigateToCountry(bCode.toLowerCase())}
                    />
                  );
                })}
              </div>
            ) : (
              <p className="font-sans text-xs md:text-sm text-slate-400 dark:text-slate-500 italic">
                {lang.noBorders}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
