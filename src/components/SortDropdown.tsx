import React from 'react';
import { ArrowUpDown } from 'lucide-react';

export type SortOption = 'NAME_ASC' | 'NAME_DESC' | 'POP_DESC' | 'POP_ASC' | 'AREA_DESC';

interface SortDropdownProps {
  value: SortOption;
  onChange: (option: SortOption) => void;
  options: { value: SortOption; label: string }[];
  label: string;
}

export default function SortDropdown({ value, onChange, options, label }: SortDropdownProps) {
  return (
    <div className="relative min-w-[200px]" id="sort-dropdown-wrapper">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
        <ArrowUpDown className="w-4 h-4" />
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="w-full pl-10 pr-10 py-3 text-sm font-sans font-semibold border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-305 appearance-none focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer shadow-2xs"
        id="sort-countries-selector"
        aria-label={label}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
