# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在此仓库中工作时提供指导。

## 项目概述

一个使用 **Tauri 2.x + React 18 + SQLite** 构建的个人笔记应用。具有 Notion 风格的 UI，支持 Markdown 编辑、颜色/图标标签和全文搜索。

## 命令

```bash
# 开发
npm run tauri dev          # 启动 Tauri 开发模式（需要 Rust）

# 构建
npm run build              # 仅构建前端
npm run tauri build        # 构建生产应用（MSI 安装包）

# 数据库
npx prisma generate        # 生成 Prisma 客户端
npx prisma migrate dev     # 运行数据库迁移
npx prisma studio          # 打开数据库 GUI

# 类型检查
npx tsc --noEmit           # TypeScript 验证
```

## 架构

### 技术栈
- **前端**: React 18 + TypeScript + Tailwind CSS 4.x
- **桌面端**: Tauri 2.x (Rust 后端)
- **数据库**: SQLite + Prisma ORM 7.x
- **编辑器**: Tiptap 3.x (所见即所得 Markdown)
- **UI 组件**: shadcn/ui 模式 + Radix 原语组件

### 目录结构
```
src/
├── components/
│   ├── ui/          # 基础 UI 组件 (Button, Input, Dialog, AlertDialog)
│   ├── layout/      # Sidebar, MainContent
│   ├── note/        # NoteList, NoteItem, NoteEditor, EditorToolbar, CreateNoteModal
│   ├── search/      # SearchBar
│   └── icons/       # IconPicker
├── hooks/           # useNotes, useAutoSave, useSearch, useKeyboard
├── lib/             # db (Prisma), colors, icons, utils
├── types/           # note.ts, app-state.ts
└── styles/          # globals.css (包含 Tiptap 样式)
```

### 数据流
1. **状态管理**: `useNotes` hook 通过 Prisma 管理所有笔记的 CRUD 操作
2. **自动保存**: `useAutoSave` 使用 500ms 防抖，在编辑器内容变化时触发
3. **搜索**: 通过 `useSearch` hook 进行客户端过滤，带 300ms 防抖

### 关键模式

**Prisma 数据库访问** (`src/lib/db.ts`):
- 开发环境使用单例 PrismaClient 模式
- Note 模型: id (UUID), title, content, color, icon, created_at, updated_at

**笔记颜色系统** (`src/lib/colors.ts`):
- 10 种预定义颜色及对应十六进制值
- 颜色: red, orange, yellow, green, blue, purple, pink, gray, brown, black

**笔记图标** (`src/lib/icons.ts`):
- 30 个按类别分组的 emoji 图标 (物品、动物、其他)

**编辑器** (`src/components/note/NoteEditor.tsx`):
- Tiptap 搭配 StarterKit, Placeholder, Image 扩展
- 内容从 props 同步，onChange 输出 HTML

**键盘快捷键** (`src/hooks/useKeyboard.ts`):
- Ctrl+N: 新建笔记
- Ctrl+K: 聚焦搜索
- Ctrl+S: 强制保存

### Tauri 配置
- 开发服务器: `http://localhost:3001`
- 窗口: 1200x800，最小 800x600
- 完整配置见 `src-tauri/tauri.conf.json`

### Prisma Schema 修改
修改 `prisma/schema.prisma` 后:
```bash
npx prisma migrate dev --name <迁移名称>
npx prisma generate
```
