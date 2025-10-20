import { Task } from '../types';

export const MockTasks: Task[] = [
  { id: '1', title: 'Setup project repository', state: 'done', dependencies: [] },
  { id: '2', title: 'Design database schema', state: 'done', dependencies: ['1'] },
  { id: '3', title: 'Implement authentication', state: 'in_progress', dependencies: ['2'] },
  { id: '4', title: 'Create user dashboard', state: 'blocked', dependencies: ['3'] },
  { id: '5', title: 'Build API endpoints', state: 'in_progress', dependencies: ['2'] },
  { id: '6', title: 'Write unit tests', state: 'blocked', dependencies: ['5'] },
  { id: '7', title: 'Setup CI/CD pipeline', state: 'todo', dependencies: ['1'] },
  { id: '8', title: 'Deploy to production', state: 'blocked', dependencies: ['4', '6', '7'] },
];