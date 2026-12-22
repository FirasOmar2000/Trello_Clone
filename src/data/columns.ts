import type { ColumnId } from '@/types/task';

// One place to describe the board columns
export const columns: { id: ColumnId; title: string; description: string; activeClass: string }[] = [
  { id: 'todo', title: 'To Do', description: 'A new task to be completed', activeClass: 'bg-green-700' },
  { id: 'progress', title: 'In Progress', description: 'A task you are working on now', activeClass: 'bg-yellow-700' },
  { id: 'done', title: 'Done', description: 'A task that has been completed', activeClass: 'bg-red-700' },
];
