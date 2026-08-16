import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Tag, Edit3, Archive, Trash2, Loader2 } from 'lucide-react';
import { categoriesService } from '@/services/categoriesService';
import type { Note } from '@/interfaces/note.interface';
import type { Category } from '@/interfaces/category.interface';

interface NoteDetailModalProps {
  note: Note | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onRemoveCategory: (noteId: string, categoryId: string) => Promise<void>; 
  onAddCategory: (noteId: string, categoryId: string) => Promise<void>;
}

export const NoteDetailModal: React.FC<NoteDetailModalProps> = ({
  note,
  isOpen,
  onClose,
  onToggleArchive,
  onDelete,
  onRemoveCategory,
  onAddCategory,
}) => {
  const navigate = useNavigate();
  const [removingCategoryId, setRemovingCategoryId] = useState<string | null>(null);

  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [adding, setAdding] = useState(false);

  // Cargar todas las categorías disponibles al abrir el modal
  useEffect(() => {
    if (isOpen) {
      categoriesService.getAll().then(setAllCategories).catch(console.error);
    }
  }, [isOpen]);

  if (!isOpen || !note) return null;

  // Filtrar categorías que la nota aún no posee
  const availableCategories = allCategories.filter(
    (cat) => !note.categories?.some((noteCat) => noteCat.id === cat.id)
  );

  const handleSelectCategory = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const categoryId = e.target.value;
    if (!categoryId) return;

    try {
      setAdding(true);
      await onAddCategory(note.id, categoryId);
    } catch (error) {
      console.error('Error al agregar categoría:', error);
    } finally {
      setAdding(false);
    }
  };

  const handleRemoveCategory = async (categoryId: string) => {
    try {
      setRemovingCategoryId(categoryId);
      await onRemoveCategory(note.id, categoryId);
    } catch (error) {
      console.error('Error al quitar la categoría:', error);
    } finally {
      setRemovingCategoryId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 z-10 flex flex-col max-h-[85vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-8 mb-4">
          <h2 className="text-xl font-bold text-white break-words">{note.title}</h2>
        </div>

        <div className="overflow-y-auto my-2 pr-2 text-slate-300 text-sm whitespace-pre-line leading-relaxed flex-1">
          {note.content}
        </div>

        {/* Sección Categorías (Badge + Selector Rápido) */}
        <div className="pt-4 border-t border-slate-800 my-4">
          <span className="text-xs font-semibold text-slate-400 block mb-2">Categories:</span>
          
          <div className="flex flex-wrap items-center gap-2">
            {/* Categorías actuales */}
            {note.categories?.map((cat) => (
              <span
                key={cat.id}
                className="bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs pl-3 pr-2 py-1 rounded-lg flex items-center gap-1.5"
              >
                <Tag className="w-3 h-3" />
                <span>{cat.name}</span>
                <button
                  type="button"
                  disabled={removingCategoryId === cat.id}
                  onClick={() => handleRemoveCategory(cat.id)}
                  className="text-indigo-400 hover:text-red-400 p-0.5 rounded-md hover:bg-red-500/20 transition-colors cursor-pointer disabled:opacity-50 ml-1"
                >
                  {removingCategoryId === cat.id ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <X className="w-3.5 h-3.5" />
                  )}
                </button>
              </span>
            ))}

            {/* Selector rápido para asociar una nueva */}
            {availableCategories.length > 0 && (
              <div className="relative flex items-center">
                {adding ? (
                  <Loader2 className="w-4 h-4 animate-spin text-indigo-400 ml-2" />
                ) : (
                  <select
                    onChange={handleSelectCategory}
                    defaultValue=""
                    className="bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:border-indigo-500 cursor-pointer"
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
        </div>

        {/* Acciones */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800 mt-auto">
          <button
            onClick={() => {
              onClose();
              navigate(`/edit-note/${note.id}`);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-indigo-400 rounded-xl text-sm font-medium transition-colors cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            Edit
          </button>

          <button
            onClick={() => {
              onClose();
              onToggleArchive(note.id);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-xl text-sm font-medium transition-colors cursor-pointer"
          >
            <Archive className="w-4 h-4" />
            File
          </button>

          <button
            onClick={() => {
              onClose();
              onDelete(note.id);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl text-sm font-medium transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Eliminate
          </button>
        </div>
      </div>
    </div>
  );
};