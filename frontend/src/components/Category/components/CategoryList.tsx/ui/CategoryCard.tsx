import React from 'react';
import { Tags, Edit2 } from 'lucide-react';
import type { Category } from '@/interfaces/category.interface';

interface CategoryCardProps {
  category: Category;
  onEdit: (category: Category) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, onEdit }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-3.5 sm:p-4 flex items-center justify-between transition-all shadow-md active:scale-[0.99] sm:active:scale-100">
      <div className="flex items-center gap-3 min-w-0 pr-2">
        <div className="bg-indigo-600/10 border border-indigo-500/20 p-2 sm:p-2.5 rounded-xl text-indigo-400 shrink-0">
          <Tags className="w-4 h-4" />
        </div>
        <span className="font-semibold text-slate-200 text-sm truncate">
          {category.name}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onEdit(category)}
        className="p-2.5 sm:p-2 rounded-xl text-slate-400 hover:text-indigo-400 hover:bg-slate-800 active:bg-slate-800 transition-colors cursor-pointer shrink-0"
        title="Editar categoría"
      >
        <Edit2 className="w-4 h-4" />
      </button>
    </div>
  );
};