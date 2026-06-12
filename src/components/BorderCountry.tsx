import React from 'react';

interface BorderCountryProps {
  key?: React.Key;
  code: string;
  name: string;
  onClick: () => void;
}

export default function BorderCountry({ code, name, onClick }: BorderCountryProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3.5 py-2 inline-flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs md:text-sm font-sans font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-150 cursor-pointer shadow-2xs"
      id={`border-link-${code.toLowerCase()}`}
    >
      <span className="text-[10px] font-mono uppercase bg-slate-100 dark:bg-slate-850 text-slate-500 px-1 py-0.5 rounded-sm">
        {code}
      </span>
      <span className="truncate max-w-[120px]">{name}</span>
    </button>
  );
}
