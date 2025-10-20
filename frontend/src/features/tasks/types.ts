export type TaskState = 'todo' | 'in_progress' | 'done' | 'blocked';

export interface Task {
  id: string;
  title: string;
  state: TaskState;
  dependencies: string[];
}

export type FilterState = TaskState | 'all';
