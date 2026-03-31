import { Plus, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NoteList } from '@/components/note/NoteList';
import { SearchBar } from '@/components/search/SearchBar';
import { NOTE_COLORS, COLOR_KEYS } from '@/lib/colors';
import type { Note, NoteColor } from '@/types/note';

interface SidebarProps {
  notes: Note[];
  currentNote: Note | null;
  filterColor: NoteColor | null;
  searchQuery: string;
  isLoading: boolean;
  onSelectNote: (note: Note) => void;
  onCreateNote: () => void;
  onFilterColor: (color: NoteColor | null) => void;
  onSearch: (query: string) => void;
}

export function Sidebar({
  notes,
  currentNote,
  filterColor,
  searchQuery,
  isLoading,
  onSelectNote,
  onCreateNote,
  onFilterColor,
  onSearch,
}: SidebarProps) {
  const colorGroups = COLOR_KEYS.reduce((acc, color) => {
    acc[color] = notes.filter((n) => n.color === color);
    return acc;
  }, {} as Record<NoteColor, Note[]>);

  return (
    <aside className="w-[260px] border-r border-gray-200 flex flex-col bg-gray-50/50">
      {/* 头部 */}
      <div className="p-3 border-b border-gray-200 flex items-center justify-between">
        <h1 className="text-base font-semibold text-gray-800">我的笔记</h1>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0"
          onClick={onCreateNote}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* 搜索栏 */}
      <SearchBar value={searchQuery} onChange={onSearch} />

      {/* 全部笔记 */}
      <div className="flex-1 overflow-auto">
        <div className="p-2">
          <button
            className={`w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors ${
              filterColor === null
                ? 'bg-gray-200 text-gray-900'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            onClick={() => onFilterColor(null)}
          >
            <FileText className="h-4 w-4" />
            <span>全部笔记</span>
            <span className="ml-auto text-xs text-gray-400">{notes.length}</span>
          </button>
        </div>

        {/* 笔记列表 */}
        {!filterColor && (
          <div className="px-2 pb-2">
            <NoteList
              notes={notes}
              currentNote={currentNote}
              isLoading={isLoading}
              onSelectNote={onSelectNote}
            />
          </div>
        )}

        {/* 颜色分类 */}
        <div className="p-2 border-t border-gray-200 mt-2">
          <div className="text-xs font-medium text-gray-500 px-2 py-1">
            按颜色筛选
          </div>
          {COLOR_KEYS.map((color) => {
            const config = NOTE_COLORS[color];
            const count = colorGroups[color].length;
            return (
              <button
                key={color}
                className={`w-full flex items-center gap-2 px-2 py-1.5 text-sm rounded-md transition-colors ${
                  filterColor === color
                    ? 'bg-gray-200 text-gray-900'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                onClick={() => onFilterColor(filterColor === color ? null : color)}
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: config.hex }}
                />
                <span>{config.name}</span>
                <span className="ml-auto text-xs text-gray-400">{count}</span>
              </button>
            );
          })}
        </div>

        {/* 筛选时的笔记列表 */}
        {filterColor && (
          <div className="px-2 pb-2">
            <NoteList
              notes={colorGroups[filterColor]}
              currentNote={currentNote}
              isLoading={isLoading}
              onSelectNote={onSelectNote}
            />
          </div>
        )}
      </div>
    </aside>
  );
}
