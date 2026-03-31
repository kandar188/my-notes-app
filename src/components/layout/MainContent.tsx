import { useState } from 'react';
import { FileText, Trash2, MoreHorizontal } from 'lucide-react';
import { NoteEditor } from '@/components/note/NoteEditor';
import { DeleteConfirmDialog } from '@/components/note/DeleteConfirmDialog';
import { Button } from '@/components/ui/button';
import type { Note } from '@/types/note';

interface MainContentProps {
  currentNote: Note | null;
  onUpdateNote: (id: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

export function MainContent({
  currentNote,
  onUpdateNote,
  onDeleteNote,
}: MainContentProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  if (!currentNote) {
    return (
      <main className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p className="text-lg">选择或创建一个笔记开始</p>
          </div>
        </div>
        <footer className="h-8 border-t border-gray-200 flex items-center px-4 text-xs text-gray-500">
          最后保存: -
        </footer>
      </main>
    );
  }

  const handleDelete = () => {
    onDeleteNote(currentNote.id);
    setShowDeleteDialog(false);
    setShowMenu(false);
  };

  return (
    <main className="flex-1 flex flex-col">
      {/* 标题栏 */}
      <header className="h-12 border-b border-gray-200 flex items-center justify-between px-4 bg-white">
        <div className="flex items-center gap-2">
          <span className="text-xl">{currentNote.icon}</span>
          <h2 className="text-lg font-semibold text-gray-800">
            {currentNote.title || '无标题'}
          </h2>
        </div>

        {/* 操作按钮 */}
        <div className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => setShowMenu(!showMenu)}
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>

          {/* 下拉菜单 */}
          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 top-8 z-20 w-36 bg-white border border-gray-200 rounded-md shadow-lg py-1">
                <button
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  onClick={() => setShowDeleteDialog(true)}
                >
                  <Trash2 className="h-4 w-4" />
                  删除笔记
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* 编辑器 */}
      <div className="flex-1 overflow-hidden">
        <NoteEditor
          content={currentNote.content}
          onChange={(content) => onUpdateNote(currentNote.id, content)}
        />
      </div>

      {/* 状态栏 */}
      <footer className="h-8 border-t border-gray-200 flex items-center px-4 text-xs text-gray-500 bg-gray-50">
        最后保存: {currentNote.updated_at.toLocaleString('zh-CN')}
      </footer>

      {/* 删除确认弹窗 */}
      <DeleteConfirmDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={handleDelete}
      />
    </main>
  );
}
