import { Task } from '@/types/task';
import { STORAGE_KEY, ASYNC_DELAY } from '@/lib/constants';

// Simulate async operation with delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface StorageInterface {
  getTasks: () => Promise<Task[]>;
  saveTasks: (tasks: Task[]) => Promise<void>;
}

export const createStorage = (): StorageInterface => {
  return {
    getTasks: async () => {
      await delay(ASYNC_DELAY);
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return [];
        
        const tasks = JSON.parse(data) as Array<any>;
        // Convert date strings back to Date objects
        return tasks.map(task => ({
          ...task,
          dueDate: task.dueDate ? new Date(task.dueDate) : null,
          createdAt: new Date(task.createdAt),
          updatedAt: new Date(task.updatedAt),
        }));
      } catch (error) {
        console.error('Error reading from storage:', error);
        return [];
      }
    },
    
    saveTasks: async (tasks: Task[]) => {
      await delay(ASYNC_DELAY);
      try {
        // Convert Date objects to ISO strings for storage
        const serialized = tasks.map(task => ({
          ...task,
          dueDate: task.dueDate instanceof Date ? task.dueDate.toISOString() : task.dueDate,
          createdAt: task.createdAt instanceof Date ? task.createdAt.toISOString() : task.createdAt,
          updatedAt: task.updatedAt instanceof Date ? task.updatedAt.toISOString() : task.updatedAt,
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
      } catch (error) {
        console.error('Error writing to storage:', error);
        throw error;
      }
    },
  };
};

export const storage = createStorage();
