import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingProps {
  message?: string;
}

export default function Loading({ message = "Yuklanmoqda..." }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-6 text-center" id="generic-loading-screen">
      <Loader2 className="w-12 h-12 text-slate-800 dark:text-slate-200 animate-spin mb-4" />
      <span className="font-sans text-sm font-medium text-slate-600 dark:text-slate-400">
        {message}
      </span>
    </div>
  );
}
