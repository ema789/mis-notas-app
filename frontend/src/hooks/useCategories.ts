import { useState, useEffect } from "react";
import { categoriesService } from "@/services/categoriesService";
import type { Category } from "@/interfaces/category.interface";

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Estado del modal
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await categoriesService.getAll();
      setCategories(data);
    } catch (err: unknown) {
      console.error("Error al cargar categorías:", err);
      setError("No se pudieron cargar las categorías.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreateModal = () => {
    setEditingCategory(null);
    setIsModalOpen(true);
  };

  const openEditModal = (category: Category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
  };

  const handleSaveCategory = async (name: string) => {
    if (editingCategory) {
      // Actualizar categoría
      const updatedCategory = await categoriesService.update(
        editingCategory.id,
        name
      );
      setCategories((prev) =>
        prev.map((c) => (c.id === updatedCategory.id ? updatedCategory : c))
      );
    } else {
      // Crear nueva categoría
      const newCategory = await categoriesService.create(name);
      setCategories((prev) => [...prev, newCategory]);
    }
    closeModal();
  };

  return {
    categories,
    loading,
    error,
    isModalOpen,
    editingCategory,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSaveCategory,
  };
};