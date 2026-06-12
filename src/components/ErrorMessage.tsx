import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  retryText?: string;
}

export default function ErrorMessage({ 
  message, 
  onRetry, 
  retryText = "Qayta urinish" 
}: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] p-8 max-w-lg mx-auto text-center" id="generic-error-component">
      <div className="bg-red-50 dark:bg-red-950/20 p-4 rounded-full mb-4 text-red-500">
        <AlertCircle className="w-10 h-10" />
      </div>
      <h3 className="text-lg font-sans font-semibold text-slate-800 dark:text-slate-100 mb-2">
        Xatolik yuz berdi
      </h3>
      <p className="font-sans text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-950 text-sm font-medium rounded-xl hover:bg-slate-700 dark:hover:bg-slate-300 transition-colors duration-150 shadow-xs cursor-pointer focus:outline-hidden"
          id="error-retry-action"
        >
          <RotateCcw className="w-4 h-4" />
          {retryText}
        </button>
      )}
    </div>
  );
}
