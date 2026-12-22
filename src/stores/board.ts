import { defineStore } from 'pinia';
import type { ColumnId, Task } from '@/types/task';

export const useBoardStore = defineStore('board', {
  state: () => ({
    tasks: { todo: [], progress: [], done: [] } as Record<ColumnId, Task[]>,
    searchText: '',
    isDialogOpen: false,
    dialogColumn: 'todo' as ColumnId, // column selected when the dialog opens
  }),

  actions: {
    openDialog(column: ColumnId) {
      this.dialogColumn = column;
      this.isDialogOpen = true;
    },
    addTask(column: ColumnId, text: string, image?: string) {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      this.tasks[column].push({ id, text, image });
    },
    removeTask(column: ColumnId, id: string) {
      this.tasks[column] = this.tasks[column].filter((task) => task.id !== id);
    },
  },
});
