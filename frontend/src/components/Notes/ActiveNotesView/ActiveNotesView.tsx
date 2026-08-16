import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '@/hooks/useNotes';
import { NoteCard } from '@/components/common/NoteCard/NoteCard';
import { NoteDetailModal } from '@/components/common/NoteDetailModal/NoteDetailModal';
import { Plus, StickyNote, Loader2 } from 'lucide-react';

export const ActiveNotesView: React.FC = () => {
  const navigate = useNavigate();
  const { notes, loading, error, handleToggleArchive, handleDelete, handleRemoveCategory, handleAddCategory } = useNotes(false);
  
  // Estado para la nota seleccionada en el Modal
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  // Obtener siempre la versión más actualizada de la nota desde el estado 'notes'
  const selectedNote = notes.find((note) => note.id === selectedNoteId) || null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">My Notes</h1>
          <p className="text-slate-400 text-sm">Manage and organize your active ideas.</p>
        </div>

        <button
          onClick={() => navigate('/create-note')}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors cursor-pointer shadow-lg shadow-indigo-600/30"
        >
          <Plus className="w-4 h-4" />
          New Note
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        </div>
      ) : error ? (
        <p className="text-red-400 text-center py-10">{error}</p>
      ) : notes.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl">
          <StickyNote className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">You have no active notes created.</p>
          <p className="text-slate-500 text-sm mt-1">Click "New Note" to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              isArchivedView={false}
              onClick={() => setSelectedNoteId(note.id)}// 👈 Abre la modal
              onToggleArchive={handleToggleArchive}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Modal de Detalle */}
      <NoteDetailModal
        note={selectedNote}
        isOpen={Boolean(selectedNoteId)}
        onClose={() => setSelectedNoteId(null)}
        onToggleArchive={handleToggleArchive}
        onDelete={handleDelete}
        onRemoveCategory={handleRemoveCategory}
        onAddCategory={handleAddCategory}
      />
    </div>
  );
};