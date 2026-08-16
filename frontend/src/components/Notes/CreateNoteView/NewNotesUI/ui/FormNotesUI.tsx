import React from "react";
import { Save, Loader2 } from "lucide-react";
import { CategorySelector } from "./CategorySelector";
import type { Category } from "@/interfaces/category.interface";

interface FormNotesUIProps {
  title: string;
  content: string;
  isEditing: boolean;
  loading: boolean;
  categories: Category[];
  selectedCategoryIds: string[];
  setTitle: (title: string) => void;
  setContent: (content: string) => void;
  toggleCategory: (categoryId: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  handleCancel: () => void;
}

export const FormNotesUI: React.FC<FormNotesUIProps> = ({
  title,
  content,
  isEditing,
  loading,
  categories,
  selectedCategoryIds,
  setTitle,
  setContent,
  toggleCategory,
  handleSubmit,
  handleCancel,
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
        {/* Título */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">
            Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Example, Supermarket shopping"
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 text-base focus:outline-none focus:border-indigo-500 transition-colors"
            required
          />
        </div>

        {/* Contenido */}
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2">
            Content *
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escribe el detalle de tu nota aquí..."
            rows={8}
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl p-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors resize-y"
            required
          />
        </div>

        {/* Categorías */}
        <CategorySelector
          categories={categories}
          selectedCategoryIds={selectedCategoryIds}
          onToggleCategory={toggleCategory}
        />
      </div>

      {/* Botones de Acción */}
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={handleCancel}
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-indigo-600/30 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{isEditing ? "Update Note" : "Save Note"}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
