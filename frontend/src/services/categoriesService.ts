import api from "@/config/api.config";
import type { Category } from "@/interfaces/category.interface";
import type { Note } from "@/interfaces/note.interface";

export const categoriesService = {
  // Obtener todas las categorías disponibles
  getAll: async (): Promise<Category[]> => {
   const response = await api.get<Category[]>('/categories');// Corregido: /categories
    return response.data;
  },

  // Crear una nueva categoría
  create: async (name: string): Promise<Category> => {
    const response = await api.post<Category>("/categories", { name });
    return response.data;
  },

  // Editar / Actualizar nombre de una categoría
  update: async (id: string, name: string): Promise<Category> => {
    const response = await api.patch<Category>(`/categories/${id}`, { name });
    return response.data;
  },

  // Asociar categoría a una nota
  addToNote: async (noteId: string, categoryId: string): Promise<Note> => {
    const response = await api.post<Note>(`/categories/note/${noteId}`, {
      categoryId,
    });
    return response.data;
  },

  // Desasociar categoría de una nota
  removeFromNote: async (noteId: string, categoryId: string): Promise<Note> => {
    const response = await api.delete<Note>(
      `/categories/note/${noteId}/category/${categoryId}`
    );
    return response.data;
  },

  // Filtrar notas por usuario y categoría
  getByCategory: async (
    userId: string,
    categoryId: string
  ): Promise<Note[]> => {
    const response = await api.get<Note[]>(
      `/categories/user/${userId}/category/${categoryId}`
    );
    return response.data;
  },
};