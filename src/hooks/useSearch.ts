import { useState, useCallback, useEffect, useRef } from 'react';
import type { Note } from '@/types/note';

interface UseSearchOptions {
  notes: Note[];
  delay?: number;
}

interface UseSearchResult {
  query: string;
  setQuery: (query: string) => void;
  results: Note[];
  isSearching: boolean;
}

export function useSearch({ notes, delay = 300 }: UseSearchOptions): UseSearchResult {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Note[]>(notes);
  const [isSearching, setIsSearching] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const performSearch = useCallback(
    (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults(notes);
        return;
      }

      const lowerQuery = searchQuery.toLowerCase().trim();
      const filtered = notes.filter((note) => {
        const titleMatch = note.title.toLowerCase().includes(lowerQuery);
        const contentMatch = note.content.toLowerCase().includes(lowerQuery);
        return titleMatch || contentMatch;
      });

      setResults(filtered);
    },
    [notes]
  );

  useEffect(() => {
    setIsSearching(true);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      performSearch(query);
      setIsSearching(false);
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [query, notes, delay, performSearch]);

  // 当 notes 变化时更新结果
  useEffect(() => {
    performSearch(query);
  }, [notes, performSearch, query]);

  return {
    query,
    setQuery,
    results,
    isSearching,
  };
}
