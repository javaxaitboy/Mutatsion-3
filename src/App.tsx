import React, { useState, useEffect } from 'react';
import { 
  HashRouter, 
  Routes, 
  Route, 
  useNavigate, 
  useParams,
  Link
} from 'react-router-dom';
import { useFavorites } from './hooks/useFavorites';
import { translations } from './utils/translations';
import { LanguageCode } from './types';
import HomeView from './components/HomeView';
import FavoritesView from './components/FavoritesView';
import CountryDetailsView from './components/CountryDetailsView';
import { Compass, Heart, Globe, HelpCircle } from 'lucide-react';

/**
 * Main Shell containing Header and Routing layout.
 */
function MainLayout() {
  const [langCode, setLangCode] = useState<LanguageCode>(() => {
    try {
      const stored = localStorage.getItem('world_explorer_lang');
      return (stored as LanguageCode) || 'uz';
    } catch {
      return 'uz';
    }
  });

  const { favorites, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const handleLanguageChange = (code: LanguageCode) => {
    setLangCode(code);
    try {
      localStorage.setItem('world_explorer_lang', code);
    } catch (err) {
      console.error(err);
    }
  };

  const currentLang = translations[langCode];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-950 flex flex-col justify-between" id="applet-viewport">
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-50 h-16 border-b border-slate-200 bg-white flex items-center shrink-0 shadow-xs" id="navigation-root-header">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo / Brand link */}
          <Link 
            to="/" 
            className="flex items-center gap-3 text-slate-900 hover:text-indigo-600 transition-colors focus:outline-hidden"
            id="applet-logo-link"
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-xs">
              W
            </div>
            <span className="font-sans font-extrabold text-xl tracking-tight uppercase">
              World<span className="text-indigo-600 font-black">Explorer</span>
            </span>
          </Link>

          {/* Controls: Language and Favorites */}
          <div className="flex items-center gap-4" id="nav-actions-panel">
            
            {/* Lang switcher flags */}
            <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200 shrink-0" id="lang-switcher-widget">
              {(['uz', 'en', 'ru'] as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLanguageChange(code)}
                  className={`px-3 py-1 text-xs font-sans tracking-wide font-bold transition-all duration-150 cursor-pointer rounded-full ${
                    langCode === code
                      ? 'bg-white shadow-sm text-indigo-600 font-black scale-105'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Link to favorites card collection */}
            <Link
              to="/favorites"
              className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-650 hover:bg-rose-100 border border-rose-100 rounded-full hover:border-rose-200 cursor-pointer transition-all duration-200 shadow-2xs"
              id="goto-favorites-pills"
            >
              <Heart className="w-4 h-4 fill-current text-rose-500 animate-pulse" />
              <span className="hidden sm:inline font-bold text-sm">{currentLang.favorites}</span>
              {favorites.length > 0 && (
                <span className="bg-rose-500 text-white text-[10px] font-mono font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-2xs">
                  {favorites.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1" id="page-content-outlet">
        <Routes>
          <Route 
            path="/" 
            element={
              <HomeView 
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onSelectCountry={(code) => navigate(`/country/${code.toLowerCase()}`)}
                lang={currentLang}
              />
            } 
          />
          <Route 
            path="/favorites" 
            element={
              <FavoritesView 
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onSelectCountry={(code) => navigate(`/country/${code.toLowerCase()}`)}
                onBack={() => navigate('/')}
                lang={currentLang}
              />
            } 
          />
          <Route 
            path="/country/:cca3" 
            element={<CountryRouteWrapper favorites={favorites} onToggleFavorite={toggleFavorite} lang={currentLang} />} 
          />
          <Route 
            path="*" 
            element={<PageNotFound lang={currentLang} />} 
          />
        </Routes>
      </main>

      {/* Footer copyright */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 mt-16" id="applet-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-slate-600" />
            <span className="font-sans font-semibold text-sm tracking-tight text-slate-200">
              WorldExplorer
            </span>
          </div>
          <p className="font-sans text-xs text-slate-500 text-center md:text-right leading-relaxed">
            &copy; 12-iyun, 2026. Barcha huquqlar himoyalangan. REST countries API va Vite orqali yaratilgan.
          </p>
        </div>
      </footer>
    </div>
  );
}

/**
 * Route level wrapping to translate params values safely
 */
function CountryRouteWrapper({
  favorites,
  onToggleFavorite,
  lang,
}: {
  favorites: string[];
  onToggleFavorite: (cca3: string) => void;
  lang: typeof translations['uz'];
}) {
  const { cca3 } = useParams<{ cca3: string }>();
  const navigate = useNavigate();

  if (!cca3) {
    return <PageNotFound lang={lang} />;
  }

  return (
    <CountryDetailsView
      cca3={cca3}
      onBack={() => navigate('/')}
      onNavigateToCountry={(code) => navigate(`/country/${code.toLowerCase()}`)}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
      lang={lang}
    />
  );
}

/**
 * Clean 404 falling route state
 */
function PageNotFound({ lang }: { lang: typeof translations['uz'] }) {
  const navigate = useNavigate();
  return (
    <div className="text-center py-16 max-w-md mx-auto space-y-6" id="not-found-fallback-ui">
      <div className="p-4 bg-slate-100 rounded-full inline-flex text-slate-400">
        <HelpCircle className="w-12 h-12" />
      </div>
      <div>
        <h2 className="text-2xl font-sans font-black text-slate-800 mb-2">
          {lang.notFoundTitle}
        </h2>
        <p className="text-sm text-slate-500 font-normal leading-relaxed">
          {lang.notFoundDesc}
        </p>
      </div>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-sans font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
        id="not-found-home-btn"
      >
        {lang.backToHome}
      </button>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <MainLayout />
    </HashRouter>
  );
}
