export type ColumnId = 'todo' | 'progress' | 'done';

export type Task = {
  id: string;
  text: string;
  image?: string; // data URL of the uploaded picture
};
