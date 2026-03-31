import { useState, useCallback, useMemo } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { MainContent } from '@/components/layout/MainContent';
import { CreateNoteModal } from '@/components/note/CreateNoteModal';
import { useNotes } from '@/hooks/useNotes';
import { useAutoSave } from '@/hooks/useAutoSave';
import { useKeyboard } from '@/hooks/useKeyboard';
import type { CreateNoteInput } from '@/types/note';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const {
    notes,
    currentNote,
    filterColor,
    isLoading,
    setFilterColor,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  } = useNotes();

  // 搜索过滤
  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) {
      return notes;
    }
    const lowerQuery = searchQuery.toLowerCase().trim();
    return notes.filter((note) => {
      const titleMatch = note.title.toLowerCase().includes(lowerQuery);
      const contentMatch = note.content.toLowerCase().includes(lowerQuery);
      return titleMatch || contentMatch;
    });
  }, [notes, searchQuery]);

  // 自动保存
  const { triggerSave, flushSave } = useAutoSave({
    delay: 500,
    onSave: useCallback(
      async (content: string) => {
        if (currentNote) {
          await updateNote(currentNote.id, { content });
        }
      },
      [currentNote, updateNote]
    ),
  });

  // 处理内容更新
  const handleContentUpdate = useCallback(
    (_id: string, content: string) => {
      triggerSave(content);
    },
    [triggerSave]
  );

  // 处理创建笔记
  const handleCreateNote = useCallback(
    async (input: CreateNoteInput) => {
      await createNote(input);
    },
    [createNote]
  );

  // 处理删除笔记
  const handleDeleteNote = useCallback(
    async (id: string) => {
      await deleteNote(id);
    },
    [deleteNote]
  );

  // 聚焦搜索框
  const focusSearch = useCallback(() => {
    const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
    if (searchInput) {
      searchInput.focus();
    }
  }, []);

  // 快捷键配置
  useKeyboard({
    shortcuts: [
      {
        key: 'n',
        ctrlKey: true,
        action: () => setModalOpen(true),
      },
      {
        key: 'k',
        ctrlKey: true,
        action: focusSearch,
      },
      {
        key: 's',
        ctrlKey: true,
        action: flushSave,
      },
    ],
  });

  return (
    <div className="flex h-screen bg-white">
      {/* 侧边栏 */}
      <Sidebar
        notes={filteredNotes}
        currentNote={currentNote}
        filterColor={filterColor}
        searchQuery={searchQuery}
        isLoading={isLoading}
        onSelectNote={selectNote}
        onCreateNote={() => setModalOpen(true)}
        onFilterColor={setFilterColor}
        onSearch={setSearchQuery}
      />

      {/* 主内容区 */}
      <MainContent
        currentNote={currentNote}
        onUpdateNote={handleContentUpdate}
        onDeleteNote={handleDeleteNote}
      />

      {/* 创建笔记弹窗 */}
      <CreateNoteModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onCreate={handleCreateNote}
      />
    </div>
  );
}

export default App;
