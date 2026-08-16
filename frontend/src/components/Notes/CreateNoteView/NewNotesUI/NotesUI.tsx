import React from 'react';
import { useNoteForm } from '@/hooks/useNoteForm';
import { Loader2 } from 'lucide-react';
import { DynamicHeaderNotes } from './ui/DynamicHeaderNotes';
import { FormNotesUI } from './ui/FormNotesUI';
import { CategoryError } from '@/components/Category/components/ui/categoryError';
import { NoteBackButton } from './ui/NoteBackButton'; // 👈 Contenedor con lógica propia

export const NotesUI: React.FC = () => {
  const noteFormState = useNoteForm();
  const { initialLoading, error, isEditing } = noteFormState;

  if (initialLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px] text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Contenedor desacoplado */}
      <NoteBackButton />

      {/* Encabezado Dinámico */}
      <DynamicHeaderNotes isEditing={isEditing} />

      {/* Alerta de Error */}
      <CategoryError error={error} />

      {/* Formulario */}
      <FormNotesUI {...noteFormState} />
    </div>
  );
};