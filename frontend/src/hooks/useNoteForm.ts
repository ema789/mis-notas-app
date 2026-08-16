import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext/useAuth';
import { notesServices } from '@/services/notesService';
import { categoriesService } from '@/services/categoriesService';
import type { Category } from '@/interfaces/category.interface';

export const useNoteForm = () => {
  const { id } = useParams<{ id: string }>(); // Si hay id, estamos EDITANDO
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  // Estados del formulario
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);

  // Estados UI
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEditing);
  const [error, setError] = useState('');

  // 1. Cargar Categorías y Datos de la Nota (si es edición)
  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        // Cargar categorías disponibles
        const categoriesData = await categoriesService.getAll();
        if (isMounted) setCategories(categoriesData);

        // Si estamos editando, obtener la nota por ID y rellenar los campos
        if (id) {
          const noteData = await notesServices.getById(id);
          if (isMounted) {
            setTitle(noteData.title);
            setContent(noteData.content);
            setSelectedCategoryIds(noteData.categories?.map((c) => c.id) || []);
          }
        }
      } catch (err) {
        console.error('Error al cargar datos:', err);
        if (isMounted) setError('No se pudieron cargar los datos de la nota.');
      } finally {
        if (isMounted) setInitialLoading(false);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [id]);

  // Alternar selección de categoría
  const toggleCategory = useCallback((categoryId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((catId) => catId !== categoryId)
        : [...prev, categoryId]
    );
  }, []);

  // Guardar (Crear o Editar)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser?.id) {
      setError('Debes estar autenticado.');
      return;
    }

    if (!title.trim() || !content.trim()) {
      setError('El título y el contenido son obligatorios.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      if (isEditing && id) {
        // Actualizar nota existente
        await notesServices.update(id, {
          title: title.trim(),
          content: content.trim(),
          categoryIds: selectedCategoryIds,
        });
      } else {
        // Crear nueva nota
        await notesServices.create({
          title: title.trim(),
          content: content.trim(),
          userId: currentUser.id,
          categoryIds: selectedCategoryIds,
        });
      }

      navigate('/');
    } catch (err: unknown) {
      const apiError = err as { response?: { data?: { message?: string | string[] } } };
      const responseMessage = apiError?.response?.data?.message;
      setError(
        Array.isArray(responseMessage)
          ? responseMessage[0]
          : responseMessage || 'Error al guardar la nota.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = useCallback(() => navigate('/'), [navigate]);
  const handleGoBack = useCallback(() => navigate(-1), [navigate]);

  return {
    isEditing,
    title,
    setTitle,
    content,
    setContent,
    selectedCategoryIds,
    categories,
    loading,
    initialLoading,
    error,
    toggleCategory,
    handleSubmit,
    handleCancel,
    handleGoBack,
  };
};