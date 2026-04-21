export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const;

export const TASK_TAGS = ['work', 'personal', 'shopping', 'health', 'other'] as const;

export const PRIORITY_COLORS: Record<string, string> = {
  low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

export const TAG_COLORS: Record<string, string> = {
  work: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  personal: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
  shopping: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  health: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  other: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
};

export const UNDO_TIMEOUT = 5000; // 5 seconds
export const STORAGE_KEY = 'todo_tasks';
export const ASYNC_DELAY = 300; // Simulate API delay
