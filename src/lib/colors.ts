import type { NoteColor } from '@/types/note';

export interface ColorConfig {
  name: string;
  hex: string;
}

export const NOTE_COLORS: Record<NoteColor, ColorConfig> = {
  red: { name: '红色', hex: '#EF4444' },
  orange: { name: '橙色', hex: '#F97316' },
  yellow: { name: '黄色', hex: '#EAB308' },
  green: { name: '绿色', hex: '#22C55E' },
  blue: { name: '蓝色', hex: '#3B82F6' },
  purple: { name: '紫色', hex: '#A855F7' },
  pink: { name: '粉色', hex: '#EC4899' },
  gray: { name: '灰色', hex: '#6B7280' },
  brown: { name: '棕色', hex: '#92400E' },
  black: { name: '黑色', hex: '#1F2937' },
} as const;

// 颜色键名列表
export const COLOR_KEYS: NoteColor[] = Object.keys(NOTE_COLORS) as NoteColor[];
