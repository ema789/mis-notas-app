import React from 'react';
import { AlertCircle } from 'lucide-react';

interface CategoryErrorProps {
  error: string | null;
}

export const CategoryError: React.FC<CategoryErrorProps> = ({ error }) => {
  if (!error) return null;

  return (
    <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/50 text-red-400 text-xs sm:text-sm p-3.5 sm:p-4 rounded-xl mb-6">
      <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
      <span>{error}</span>
    </div>
  );
};