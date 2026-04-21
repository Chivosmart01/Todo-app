import { Task, TaskFilter, TaskSort } from '@/types/task';

export const filterTasks = (tasks: Task[], filter: TaskFilter): Task[] => {
  switch (filter) {
    case 'active':
      return tasks.filter(t => !t.completed);
    case 'completed':
      return tasks.filter(t => t.completed);
    case 'all':
    default:
      return tasks;
  }
};

export const sortTasks = (tasks: Task[], sort: TaskSort): Task[] => {
  const sorted = [...tasks];
  
  switch (sort) {
    case 'priority':
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    
    case 'alphabetical':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    
    case 'date':
    default:
      return sorted.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
};

export const searchTasks = (tasks: Task[], query: string): Task[] => {
  if (!query.trim()) return tasks;
  
  const lower = query.toLowerCase();
  return tasks.filter(task => 
    task.title.toLowerCase().includes(lower) ||
    (task.description?.toLowerCase().includes(lower) ?? false)
  );
};

export const isTaskOverdue = (task: Task): boolean => {
  if (!task.dueDate || task.completed) return false;
  return new Date(task.dueDate) < new Date();
};

export const isTaskDueSoon = (task: Task): boolean => {
  if (!task.dueDate || task.completed) return false;
  
  const dueDate = new Date(task.dueDate);
  const now = new Date();
  const msPerDay = 24 * 60 * 60 * 1000;
  const daysUntilDue = (dueDate.getTime() - now.getTime()) / msPerDay;
  
  return daysUntilDue > 0 && daysUntilDue <= 3;
};

export const formatDate = (date: Date | null | undefined): string => {
  if (!date) return '';
  
  const d = new Date(date);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
  
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
