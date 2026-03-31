import { Loader2 } from 'lucide-react';
import { NoteItem } from './NoteItem';
import type { Note } from '@/types/note';

interface NoteListProps {
  notes: Note[];
  currentNote: Note | null;
  isLoading: boolean;
  onSelectNote: (note: Note) => void;
}

export function NoteList({
  notes,
  currentNote,
  isLoading,
  onSelectNote,
}: NoteListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="text-sm text-gray-400 text-center py-4">
        暂无笔记
      </div>
    );
  }

  return (
    <div className="space-y-0.5">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          isActive={currentNote?.id === note.id}
          onClick={() => onSelectNote(note)}
        />
      ))}
    </div>
  );
}
