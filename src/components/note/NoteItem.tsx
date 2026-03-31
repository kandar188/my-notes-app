import { NOTE_COLORS } from '@/lib/colors';
import type { Note } from '@/types/note';

interface NoteItemProps {
  note: Note;
  isActive: boolean;
  onClick: () => void;
}

export function NoteItem({ note, isActive, onClick }: NoteItemProps) {
  const colorConfig = NOTE_COLORS[note.color];

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors text-left group ${
        isActive
          ? 'bg-gray-200 text-gray-900'
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {/* 图标 */}
      <span className="text-base flex-shrink-0">{note.icon}</span>

      {/* 标题 */}
      <span className="flex-1 truncate font-medium">
        {note.title || '无标题'}
      </span>

      {/* 颜色点 */}
      <span
        className="w-2 h-2 rounded-full flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: colorConfig.hex }}
      />
    </button>
  );
}
