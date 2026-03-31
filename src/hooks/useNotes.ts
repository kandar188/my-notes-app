import { useState, useCallback, useEffect } from 'react';
import { prisma } from '@/lib/db';
import type { Note, CreateNoteInput, UpdateNoteInput, NoteColor } from '@/types/note';

// 将 Prisma 返回的数据转换为 Note 类型
function toNote(data: {
  id: string;
  title: string;
  content: string;
  color: string;
  icon: string;
  created_at: Date;
  updated_at: Date;
}): Note {
  return {
    ...data,
    color: data.color as NoteColor,
    icon: data.icon as Note['icon'],
  };
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [filterColor, setFilterColor] = useState<NoteColor | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // 加载笔记列表
  const loadNotes = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = filterColor
        ? await prisma.note.findMany({
            where: { color: filterColor },
            orderBy: { updated_at: 'desc' },
          })
        : await prisma.note.findMany({
            orderBy: { updated_at: 'desc' },
          });
      setNotes(result.map(toNote));
    } catch (error) {
      console.error('Failed to load notes:', error);
    } finally {
      setIsLoading(false);
    }
  }, [filterColor]);

  // 创建笔记
  const createNote = useCallback(async (input: CreateNoteInput): Promise<Note | null> => {
    try {
      const note = await prisma.note.create({
        data: {
          title: input.title,
          color: input.color,
          icon: input.icon,
        },
      });
      const typedNote = toNote(note);
      setNotes((prev) => [typedNote, ...prev]);
      setCurrentNote(typedNote);
      return typedNote;
    } catch (error) {
      console.error('Failed to create note:', error);
      return null;
    }
  }, []);

  // 更新笔记
  const updateNote = useCallback(async (id: string, input: UpdateNoteInput): Promise<Note | null> => {
    try {
      const note = await prisma.note.update({
        where: { id },
        data: input,
      });
      const typedNote = toNote(note);
      setNotes((prev) =>
        prev.map((n) => (n.id === id ? typedNote : n))
      );
      if (currentNote?.id === id) {
        setCurrentNote(typedNote);
      }
      return typedNote;
    } catch (error) {
      console.error('Failed to update note:', error);
      return null;
    }
  }, [currentNote]);

  // 删除笔记
  const deleteNote = useCallback(async (id: string): Promise<boolean> => {
    try {
      await prisma.note.delete({
        where: { id },
      });
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (currentNote?.id === id) {
        setCurrentNote(null);
      }
      return true;
    } catch (error) {
      console.error('Failed to delete note:', error);
      return false;
    }
  }, [currentNote]);

  // 选中笔记
  const selectNote = useCallback((note: Note | null) => {
    setCurrentNote(note);
  }, []);

  // 初始化加载
  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  return {
    notes,
    currentNote,
    filterColor,
    isLoading,
    setFilterColor,
    loadNotes,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  };
}
