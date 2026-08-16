import React from "react";
import { useNavigate } from "react-router-dom";
import { Archive, ArchiveRestore, Trash2, Edit3, Tag } from "lucide-react";
import type { Note } from "@/interfaces/note.interface";

interface NoteCardProps {
  note: Note | null;
  isArchivedView?: boolean;
  onToggleArchive: (id: string) => void;
  onDelete: (id: string) => void;
  onClick?: () => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  isArchivedView = false,
  onToggleArchive,
  onDelete,
  onClick,
}) => {
  const navigate = useNavigate();

  if (!note) return null;

  return (
    <div
        onClick={onClick} 
        className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-700 transition-all shadow-lg group">
      <div>
        {/* Título */}
        <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">
          {note.title}
        </h3>

        {/* Contenido */}
        <p className="text-slate-400 text-sm whitespace-pre-line mb-4 line-clamp-4">
          {note.content}
        </p>

        {/* Categorías */}
        {note.categories && note.categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {note.categories.map((cat) => (
              <span
                key={cat.id}
                className="bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1"
              >
                <Tag className="w-3 h-3" />
                {cat.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Botones de Acción */}
      <div 
          className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800/60 mt-auto"
          onClick={(e) => e.stopPropagation()}
      >
        {!isArchivedView && (
          <button
            onClick={() => navigate(`/edit-note/${note.id}`)}
            className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            title="Editar Nota"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={() => onToggleArchive(note.id)}
          className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          title={isArchivedView ? "Desarchivar Nota" : "Archivar Nota"}
        >
          {isArchivedView ? (
            <ArchiveRestore className="w-4 h-4" />
          ) : (
            <Archive className="w-4 h-4" />
          )}
        </button>

        <button
          onClick={() => onDelete(note.id)}
          className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          title="Eliminar Nota"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
