export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskTag = 'work' | 'personal' | 'shopping' | 'health' | 'other';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  dueDate?: Date | null;
  tags: TaskTag[];
  createdAt: Date;
  updatedAt: Date;
}

export type TaskFilter = 'all' | 'active' | 'completed';
export type TaskSort = 'date' | 'priority' | 'alphabetical';

export interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Task>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  completeTask: (id: string) => Promise<Task>;
  getTasks: (filter?: TaskFilter, sort?: TaskSort) => Task[];
  undoDelete: () => Promise<void>;
}
