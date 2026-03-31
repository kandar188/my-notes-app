import type { Note, NoteColor } from './note';

// 应用状态接口
export interface AppState {
  notes: Note[];              // 笔记列表
  currentNote: Note | null;   // 当前选中的笔记
  searchQuery: string;        // 搜索关键词
  filterColor: NoteColor | null; // 颜色筛选
  isLoading: boolean;         // 加载状态
  sidebarCollapsed: boolean;  // 侧边栏折叠状态
}

// 应用操作类型
export type AppAction =
  | { type: 'SET_NOTES'; payload: Note[] }
  | { type: 'SET_CURRENT_NOTE'; payload: Note | null }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTER_COLOR'; payload: NoteColor | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string };
