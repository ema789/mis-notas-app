import React from 'react';
import { FileText } from 'lucide-react';

interface DynamicHeaderNotesProps {
  isEditing: boolean;
}

export const DynamicHeaderNotes: React.FC<DynamicHeaderNotesProps> = ({ isEditing }) => {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="bg-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-600/30">
        <FileText className="w-6 h-6 text-white" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-white">
          {isEditing ? 'Edit Note' : 'New Note'}
        </h1>
        <p className="text-slate-400 text-sm">
          {isEditing
            ? 'Modify the information or categories of your note.'
            : 'Create a note and assign categories to it.'}
        </p>
      </div>
    </div>
  );
};