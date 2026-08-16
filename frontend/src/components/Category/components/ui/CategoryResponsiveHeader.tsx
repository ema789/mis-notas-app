import React from "react";
import { Tags, Plus } from "lucide-react";

interface CategoryResponsiveHeaderProps {
  onOpenCreateModal: () => void;
}

export const CategoryResponsiveHeader: React.FC<
  CategoryResponsiveHeaderProps
> = ({ onOpenCreateModal }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-2.5 sm:p-3 rounded-xl shadow-lg shadow-indigo-600/30 shrink-0">
          <Tags className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Categories
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm">
            Organize your notes by assigning them custom tags.
          </p>
        </div>
      </div>

      {/* Botón Desktop / Tablet */}
      <button
        type="button"
        onClick={onOpenCreateModal}
        className="hidden sm:flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-indigo-600/30 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>New Category</span>
      </button>
    </div>
  );
};
