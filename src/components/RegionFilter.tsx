import React from 'react';
import { ChevronDown } from 'lucide-react';

interface RegionFilterProps {
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
  regions: string[];
  placeholder: string;
  allLabel: string;
}

export default function RegionFilter({
  selectedRegion,
  onSelectRegion,
  regions,
  placeholder,
  allLabel
}: RegionFilterProps) {
  return (
    <div className="relative min-w-[200px]" id="region-filter-wrapper">
      <div className="md:hidden">
        {/* Native mobile-friendly selector */}
        <select
          value={selectedRegion}
          onChange={(e) => onSelectRegion(e.target.value)}
          className="w-full px-4 py-3 text-sm font-sans font-semibold border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 appearance-none focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer shadow-3xs"
          id="region-filter-mobile"
        >
          <option value="">{placeholder}</option>
          <option value="ALL">{allLabel}</option>
          {regions.map((reg) => (
            <option key={reg} value={reg}>
              {reg}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

      {/* Elegant bento-like pill row on desktop */}
      <div className="hidden md:flex flex-wrap gap-2" id="region-filter-desktop">
        <button
          onClick={() => onSelectRegion('ALL')}
          className={`px-4 py-2 rounded-xl text-xs font-sans font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
            selectedRegion === 'ALL' || selectedRegion === ''
              ? 'bg-indigo-650 border-indigo-650 text-white shadow-sm'
              : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-650 hover:text-slate-900'
          }`}
        >
          {allLabel}
        </button>
        {regions.map((reg) => (
          <button
            key={reg}
            onClick={() => onSelectRegion(reg)}
            className={`px-4 py-2 rounded-xl text-xs font-sans font-extrabold uppercase tracking-wider border transition-all cursor-pointer ${
              selectedRegion === reg
                ? 'bg-indigo-650 border-indigo-650 text-white shadow-sm'
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-650 hover:text-slate-900'
            }`}
          >
            {reg}
          </button>
        ))}
      </div>
    </div>
  );
}
