import React from 'react';
import { Tags, Plus } from 'lucide-react';

interface CategoryEmptyStateProps {
  onCreateClick: () => void;
}

export const CategoryEmptyState: React.FC<CategoryEmptyStateProps> = ({ onCreateClick }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-3 shadow-xl">
      <div className="bg-slate-800/80 w-12 h-12 rounded-full flex items-center justify-center mx-auto text-slate-400">
        <Tags className="w-6 h-6" />
      </div>
      <h3 className="text-base sm:text-lg font-bold text-white">
        Sin categorías
      </h3>
      <p className="text-slate-400 text-xs sm:text-sm max-w-sm mx-auto">
        Aún no has creado ninguna categoría. Agrega una para empezar a organizar tus notas.
      </p>
      <button
        type="button"
        onClick={onCreateClick}
        className="inline-flex items-center justify-center gap-2 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors mt-2 cursor-pointer w-full sm:w-auto"
      >
        <Plus className="w-4 h-4" />
        <span>Crear Primera Categoría</span>
      </button>
    </div>
  );
};