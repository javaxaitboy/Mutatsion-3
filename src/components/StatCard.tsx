import React from 'react';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  subtitle?: string;
  colorClass?: string;
}

export default function StatCard({ 
  icon, 
  title, 
  value, 
  subtitle,
  colorClass = "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-100"
}: StatCardProps) {
  return (
    <div 
      className={`p-5 rounded-2xl border flex items-start gap-4 transition-transform hover:-translate-y-0.5 duration-200 ${colorClass}`}
      id={`stat-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="p-3 bg-white/70 dark:bg-black/20 rounded-xl shadow-xs self-center">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-sans text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1 leading-none">
          {title}
        </p>
        <p className="font-sans text-lg md:text-xl font-bold truncate tracking-tight">
          {value}
        </p>
        {subtitle && (
          <p className="font-sans text-xs text-slate-500 mt-1 truncate">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
