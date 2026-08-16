import React from 'react';
import { useNotes } from '@/hooks/useNotes';
import { NoteCard } from '@/components/common/NoteCard/NoteCard';
import { Archive, Loader2 } from 'lucide-react';

export const ArchivedNotesView: React.FC = () => {
  const { notes, loading, error, handleToggleArchive, handleDelete } = useNotes(true);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Archive className="w-6 h-6 text-amber-500" />
          Archived Notes
        </h1>
        <p className="text-slate-400 text-sm">Notes hidden from the main view. You can unarchive them at any time.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        </div>
      ) : error ? (
        <p className="text-red-400 text-center py-10">{error}</p>
      ) : notes.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl">
          <Archive className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">No archived notes</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              isArchivedView={true}
              onToggleArchive={handleToggleArchive}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};