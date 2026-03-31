import { useCallback, useRef } from 'react';

interface UseAutoSaveOptions {
  delay?: number;
  onSave: (content: string) => Promise<void>;
}

export function useAutoSave({ delay = 500, onSave }: UseAutoSaveOptions) {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contentRef = useRef<string>('');

  const triggerSave = useCallback(
    (content: string) => {
      contentRef.current = content;

      // 清除之前的定时器
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // 设置新的定时器
      timeoutRef.current = setTimeout(() => {
        onSave(contentRef.current);
      }, delay);
    },
    [delay, onSave]
  );

  // 立即保存
  const flushSave = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      onSave(contentRef.current);
    }
  }, [onSave]);

  return { triggerSave, flushSave };
}
