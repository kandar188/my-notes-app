import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { IconPicker } from '@/components/icons/IconPicker';
import { DEFAULT_ICON } from '@/lib/icons';
import type { NoteColor, NoteIcon, CreateNoteInput } from '@/types/note';

interface CreateNoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (input: CreateNoteInput) => Promise<void>;
}

export function CreateNoteModal({
  open,
  onOpenChange,
  onCreate,
}: CreateNoteModalProps) {
  const [title, setTitle] = useState('');
  const [color, setColor] = useState<NoteColor>('black');
  const [icon, setIcon] = useState<NoteIcon>(DEFAULT_ICON);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) {
      return;
    }

    setIsCreating(true);
    try {
      await onCreate({
        title: title.trim(),
        color,
        icon,
      });
      // 重置表单
      setTitle('');
      setColor('black');
      setIcon(DEFAULT_ICON);
      onOpenChange(false);
    } finally {
      setIsCreating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && title.trim()) {
      handleCreate();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>创建新笔记</DialogTitle>
        </DialogHeader>

        <div className="py-4">
          <IconPicker
            selectedColor={color}
            selectedIcon={icon}
            onColorChange={setColor}
            onIconChange={setIcon}
          />

          <div className="mt-4">
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              笔记标题
            </label>
            <Input
              placeholder="输入笔记标题..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={100}
              autoFocus
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isCreating}
          >
            取消
          </Button>
          <Button
            onClick={handleCreate}
            disabled={!title.trim() || isCreating}
          >
            {isCreating ? '创建中...' : '创建'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
