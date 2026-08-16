import React from "react";
import { Plus } from "lucide-react";
import { CategoryResponsiveHeader } from "./ui/CategoryResponsiveHeader";
import { CategoryError } from "./ui/categoryError";
import { CategoryModal } from "./ui/CategoryModal";
import { CategoryList } from "./CategoryList.tsx/CategoryList";
import type { Category } from "@/interfaces/category.interface";

interface CategoryUIProps {
  categories: Category[];
  loading: boolean;
  error: string | null;
  isModalOpen: boolean;
  editingCategory: Category | null;
  openCreateModal: () => void;
  openEditModal: (category: Category) => void;
  closeModal: () => void;
  handleSaveCategory: (name: string) => Promise<void>;
}

export const CategoryUI: React.FC<CategoryUIProps> = ({
  categories,
  loading,
  error,
  isModalOpen,
  editingCategory,
  openCreateModal,
  openEditModal,
  closeModal,
  handleSaveCategory,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-6 relative min-h-[calc(100dvh-4rem)]">
      {/* Encabezado Responsivo */}
      <CategoryResponsiveHeader onOpenCreateModal={openCreateModal} />

      {/* Alerta de Error */}
      <CategoryError error={error} />

      {/* Lista de Categorías y Estados */}
      <CategoryList
        loading={loading}
        categories={categories}
        onOpenCreateModal={openCreateModal}
        onOpenEditModal={openEditModal}
      />

      {/* Botón Flotante para Mobile (FAB) */}
      <button
        type="button"
        onClick={openCreateModal}
        className="sm:hidden fixed bottom-20 right-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white p-3.5 rounded-full shadow-2xl shadow-indigo-600/50 transition-all cursor-pointer z-40 flex items-center justify-center"
        style={{ bottom: "calc(5rem + env(safe-area-inset-bottom))" }}
        aria-label="New Category"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Modal */}
      <CategoryModal
        isOpen={isModalOpen}
        categoryToEdit={editingCategory}
        onClose={closeModal}
        onSave={handleSaveCategory}
      />
    </div>
  );
};