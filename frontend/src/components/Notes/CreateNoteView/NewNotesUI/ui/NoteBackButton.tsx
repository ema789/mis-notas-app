import React from 'react';
import { useNoteForm } from '@/hooks/useNoteForm';
import { BackButton } from '@/components/common/BackButton/BackButton';

export const NoteBackButton: React.FC = () => {
  const { handleGoBack } = useNoteForm();

  return <BackButton onClick={handleGoBack} className="mb-6" />;
};