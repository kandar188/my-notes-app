import type { NoteIcon } from '@/types/note';

// 图标分组
export const ICON_GROUPS = {
  objects: {
    name: '物品',
    icons: ['📝', '📚', '💡', '🎯', '⭐', '🔥', '💻', '🚀', '📌', '🎨'] as NoteIcon[],
  },
  animals: {
    name: '动物',
    icons: ['🐱', '🐶', '🐻', '🦊', '🐼', '🐨', '🦁', '🐯', '🦄', '🐰'] as NoteIcon[],
  },
  others: {
    name: '其他',
    icons: ['🐸', '🦋', '🌸', '🍀', '🌈', '🎀', '🎁', '🎪', '🎭', '🎬'] as NoteIcon[],
  },
} as const;

// 所有图标列表
export const ALL_ICONS: NoteIcon[] = [
  ...ICON_GROUPS.objects.icons,
  ...ICON_GROUPS.animals.icons,
  ...ICON_GROUPS.others.icons,
];

// 默认图标
export const DEFAULT_ICON: NoteIcon = '📝';
