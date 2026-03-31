// 笔记颜色类型
export type NoteColor =
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'purple'
  | 'pink'
  | 'gray'
  | 'brown'
  | 'black';

// 笔记图标类型
export type NoteIcon =
  | '📝' | '📚' | '💡' | '🎯' | '⭐'
  | '🔥' | '💻' | '🚀' | '📌' | '🎨'
  | '🐱' | '🐶' | '🐻' | '🦊' | '🐼'
  | '🐨' | '🦁' | '🐯' | '🦄' | '🐰'
  | '🐸' | '🦋' | '🌸' | '🍀' | '🌈'
  | '🎀' | '🎁' | '🎪' | '🎭' | '🎬';

// 笔记接口
export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  icon: NoteIcon;
  created_at: Date;
  updated_at: Date;
}

// 创建笔记输入
export interface CreateNoteInput {
  title: string;
  color: NoteColor;
  icon: NoteIcon;
}

// 更新笔记输入
export interface UpdateNoteInput {
  title?: string;
  content?: string;
  color?: NoteColor;
  icon?: NoteIcon;
}
