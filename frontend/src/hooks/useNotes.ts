import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext/useAuth';
import { notesServices } from '@/services/notesService';
import { categoriesService } from '@/services/categoriesService';
import type { Note } from '@/interfaces/note.interface';

export const useNotes = (isArchivedView = false) => {
  const { currentUser } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 1. Extraer el ID para usar una variable primitiva constante
  const userId = currentUser?.id;

  // Cargar notas (activas o archivadas según la vista)
  const fetchNotes = useCallback(async () => {
    if (!userId) return; // Usar la variable primitiva local
    try {
      setLoading(true);
      setError('');
      const data = isArchivedView
        ? await notesServices.getArchivedByUser(userId)
        : await notesServices.getActiveByUser(userId);
      setNotes(data);
    } catch (err) {
      console.error('Error al cargar notas:', err);
      setError('No se pudieron obtener las notas.');
    } finally {
      setLoading(false);
    }
  }, [userId, isArchivedView]); // 2. Pasar directamente userId como dependencia

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Alternar archivado
  const handleToggleArchive = async (id: string) => {
    try {
      await notesServices.toggleArchive(id);
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {
      console.error('Error al cambiar estado:', err);
    }
  };

  // Eliminar nota
  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar esta nota?')) return;
    try {
      await notesServices.delete(id);
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {
      console.error('Error al eliminar nota:', err);
    }
  };

  const handleRemoveCategory = async (noteId: string, categoryId: string) => {
  try {
    await categoriesService.removeFromNote(noteId, categoryId);
    
    // Actualizar el estado local para reflejar la eliminación de la categoría al instante
    setNotes((prevNotes) =>
      prevNotes.map((note) => {
        if (note.id !== noteId) return note;
        return {
          ...note,
          categories: note.categories?.filter((cat) => cat.id !== categoryId),
        };
      })
    );
  } catch (err) {
    console.error('Error al remover categoría:', err);
  }
};

// Asociar categoría en tiempo real
const handleAddCategory = async (noteId: string, categoryId: string) => {
  try {
    const updatedNote = await categoriesService.addToNote(noteId, categoryId);

    setNotes((prevNotes) =>
      prevNotes.map((note) => {
        if (note.id !== noteId) return note;
        // Si la API devuelve la nota actualizada, la usamos; si no, combinamos la respuesta
        return updatedNote.categories ? updatedNote : { ...note, ...updatedNote };
      })
    );
  } catch (err) {
    console.error('Error al asociar categoría:', err);
    throw err;
  }
};

  return { notes, loading, error, handleToggleArchive, handleDelete, handleAddCategory, handleRemoveCategory, reload: fetchNotes };
};