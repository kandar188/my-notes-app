import { useEffect, useCallback } from 'react';

interface KeyboardShortcut {
  key: string;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  action: () => void;
  description?: string;
}

interface UseKeyboardOptions {
  shortcuts: KeyboardShortcut[];
  enabled?: boolean;
}

export function useKeyboard({ shortcuts, enabled = true }: UseKeyboardOptions) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      // 如果焦点在输入框中，跳过某些快捷键
      const target = event.target as HTMLElement;
      const isInputFocused =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      for (const shortcut of shortcuts) {
        const keyMatch = event.key.toLowerCase() === shortcut.key.toLowerCase();
        const ctrlMatch = !!shortcut.ctrlKey === event.ctrlKey;
        const shiftMatch = !!shortcut.shiftKey === event.shiftKey;
        const altMatch = !!shortcut.altKey === event.altKey;

        if (keyMatch && ctrlMatch && shiftMatch && altMatch) {
          // 在输入框中时，只允许特定快捷键
          if (isInputFocused && !shortcut.ctrlKey) {
            continue;
          }

          event.preventDefault();
          shortcut.action();
          return;
        }
      }
    },
    [shortcuts, enabled]
  );

  useEffect(() => {
    if (enabled) {
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [handleKeyDown, enabled]);
}

// 预定义的快捷键配置
export const SHORTCUTS = {
  NEW_NOTE: { key: 'n', ctrlKey: true, description: '新建笔记 (Ctrl+N)' },
  SEARCH: { key: 'k', ctrlKey: true, description: '搜索 (Ctrl+K)' },
  SAVE: { key: 's', ctrlKey: true, description: '保存 (Ctrl+S)' },
  DELETE: { key: 'Delete', description: '删除笔记' },
} as const;
