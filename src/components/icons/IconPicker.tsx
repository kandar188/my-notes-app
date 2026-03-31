import { NOTE_COLORS, COLOR_KEYS } from '@/lib/colors';
import { ICON_GROUPS } from '@/lib/icons';
import type { NoteColor, NoteIcon } from '@/types/note';

interface IconPickerProps {
  selectedColor: NoteColor;
  selectedIcon: NoteIcon;
  onColorChange: (color: NoteColor) => void;
  onIconChange: (icon: NoteIcon) => void;
}

export function IconPicker({
  selectedColor,
  selectedIcon,
  onColorChange,
  onIconChange,
}: IconPickerProps) {
  return (
    <div className="space-y-4">
      {/* 颜色选择 */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          选择颜色
        </label>
        <div className="grid grid-cols-5 gap-2">
          {COLOR_KEYS.map((color) => {
            const config = NOTE_COLORS[color];
            return (
              <button
                key={color}
                type="button"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                  selectedColor === color
                    ? 'ring-2 ring-offset-2 ring-gray-400 scale-110'
                    : 'hover:scale-105'
                }`}
                style={{ backgroundColor: config.hex }}
                onClick={() => onColorChange(color)}
                title={config.name}
              >
                {selectedColor === color && (
                  <span className="text-white text-xs">✓</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 图标选择 */}
      <div>
        <label className="text-sm font-medium text-gray-700 mb-2 block">
          选择图标
        </label>
        {Object.entries(ICON_GROUPS).map(([key, group]) => (
          <div key={key} className="mb-2">
            <div className="text-xs text-gray-500 mb-1">{group.name}</div>
            <div className="grid grid-cols-10 gap-1">
              {group.icons.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  className={`w-7 h-7 text-lg flex items-center justify-center rounded transition-colors ${
                    selectedIcon === icon
                      ? 'bg-gray-200 ring-1 ring-gray-300'
                      : 'hover:bg-gray-100'
                  }`}
                  onClick={() => onIconChange(icon)}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
