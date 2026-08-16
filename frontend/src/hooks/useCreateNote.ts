import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext/useAuth';
import { notesServices } from '@/services/notesService';
import { categoriesService } from '@/services/categoriesService';
import type { Category } from '@/interfaces/category.interface';

export const useCreateNote = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  // Estados del formulario
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);

  // Estados de carga y feedback
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Cargar categorías al montar el hook
  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const data = await categoriesService.getAll();
        if (isMounted) setCategories(data);
      } catch (err) {
        console.error('Error al obtener categorías:', err);
      }
    };

    fetchCategories();

    // Cleanup para evitar actualizar estado si el componente se desmonta rápido
    return () => {
      isMounted = false;
    };
  }, []);

  // Alternar selección de categoría (memoizado)
  const toggleCategory = useCallback((categoryId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  }, []);

  // Guardar la nota
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser?.id) {
      setError('Debes estar autenticado para crear una nota.');
      return;
    }

    if (!title.trim() || !content.trim()) {
      setError('El título y el contenido son obligatorios.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await notesServices.create({
        title: title.trim(),
        content: content.trim(),
        userId: currentUser.id,
        categoryIds: selectedCategoryIds,
      });

      navigate('/');
    } catch (err: unknown) {
      const apiError = err as { response?: { data?: { message?: string | string[] } } };
      const responseMessage = apiError?.response?.data?.message;

      // Si Class-Validator de NestJS devuelve una lista de errores (array), toma el primero
      if (Array.isArray(responseMessage)) {
        setError(responseMessage[0] || 'Error al guardar la nota.');
      } else {
        setError(responseMessage || 'Error al guardar la nota.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = useCallback(() => navigate('/'), [navigate]);
  const handleGoBack = useCallback(() => navigate(-1), [navigate]);

  return {
    title,
    setTitle,
    content,
    setContent,
    selectedCategoryIds,
    categories,
    loading,
    error,
    toggleCategory,
    handleSubmit,
    handleCancel,
    handleGoBack,
  };
};