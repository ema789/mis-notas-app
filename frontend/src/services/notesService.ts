import api from '@/config/api.config';
import type { Note } from '@/interfaces/note.interface';

// Tipos para las peticiones de creación y actualización
export interface CreateNoteInput {
  title: string;
  content: string;
  userId: string;
  categoryIds?: string[];
}

export interface UpdateNoteInput {
  title?: string;
  content?: string;
  categoryIds?: string[];
}

export const notesServices = {
  // Obtener notas activas por usuario
  getActiveByUser: async (userId: string): Promise<Note[]> => {
    const response = await api.get<Note[]>(`/notes/user/${userId}/active`);
    return response.data;
  },

  // Obtener notas archivadas por usuario
  getArchivedByUser: async (userId: string): Promise<Note[]> => {
    const response = await api.get<Note[]>(`/notes/user/${userId}/archived`);
    return response.data;
  },

  // Obtener una nota específica por su ID 👈 (Agregado)
  getById: async (id: string): Promise<Note> => {
    const response = await api.get<Note>(`/notes/${id}`);
    return response.data;
  },

  // Crear una nueva nota
  create: async (data: CreateNoteInput): Promise<Note> => {
    const response = await api.post<Note>('/notes', data);
    return response.data;
  },

  // Actualizar una nota existente
  update: async (id: string, data: UpdateNoteInput): Promise<Note> => {
    const response = await api.patch<Note>(`/notes/${id}`, data);
    return response.data;
  },

  // Alternar archivado de una nota
  toggleArchive: async (id: string): Promise<Note> => {
    const response = await api.patch<Note>(`/notes/${id}/archive`);
    return response.data;
  },

  // Eliminar una nota
  delete: async (id: string): Promise<void> => {
    await api.delete(`/notes/${id}`);
  },
};