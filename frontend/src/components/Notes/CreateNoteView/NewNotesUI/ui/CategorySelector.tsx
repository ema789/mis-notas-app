import React from 'react';
import { Tags, Tag, X } from 'lucide-react';
import type { Category } from '@/interfaces/category.interface';

interface CategorySelectorProps {
  categories: Category[];
  selectedCategoryIds: string[];
  onToggleCategory: (categoryId: string) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategoryIds,
  onToggleCategory,
}) => {
  const selectedCategories = categories.filter((cat) => selectedCategoryIds.includes(cat.id));
  const availableCategories = categories.filter((cat) => !selectedCategoryIds.includes(cat.id));

  const handleSelectCategory = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const categoryId = e.target.value;
    if (categoryId) {
      onToggleCategory(categoryId);
      e.target.value = '';
    }
  };

  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-3">
        <Tags className="w-4 h-4 text-indigo-400" />
        Categories
      </label>

      {categories.length === 0 ? (
        <p className="text-xs text-slate-500 italic bg-slate-800/40 p-3 rounded-xl border border-slate-800">
          No categories have been created yet. You can add them from the Categories section.
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          {/* Categorías asignadas */}
          {selectedCategories.map((cat) => (
            <span
              key={cat.id}
              className="bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs pl-3 pr-2 py-1.5 rounded-xl flex items-center gap-1.5"
            >
              <Tag className="w-3 h-3" />
              <span>{cat.name}</span>
              <button
                type="button"
                onClick={() => onToggleCategory(cat.id)}
                className="text-indigo-400 hover:text-red-400 p-0.5 rounded-md hover:bg-red-500/20 transition-colors cursor-pointer ml-1"
                title="Remove category"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}

          {/* Dropdown para agregar más categorías */}
          {availableCategories.length > 0 && (
            <select
              onChange={handleSelectCategory}
              defaultValue=""
              className="bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              <option value="" disabled>
                + Add category
              </option>
              {availableCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
    </div>
  );
};