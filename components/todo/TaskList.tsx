'use client';

import React, { useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { motion } from 'framer-motion';
import { useTasks } from '@/hooks/useTasks';
import { TaskCard } from './TaskCard';
import { TaskFilter, TaskSort } from '@/types/task';
import { searchTasks } from '@/services/taskUtils';

interface TaskListProps {
  filter: TaskFilter;
  sort: TaskSort;
  searchQuery: string;
}

export const TaskList: React.FC<TaskListProps> = ({ filter, sort, searchQuery }) => {
  const { getTasks, loading } = useTasks();

  const filteredTasks = useMemo(() => {
    const tasks = getTasks(filter, sort);
    return searchTasks(tasks, searchQuery);
  }, [getTasks, filter, sort, searchQuery]);

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 rounded-lg border border-border bg-background animate-pulse" />
        ))}
      </div>
    );
  }

  if (filteredTasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background px-4 py-12 text-center"
      >
        <div className="text-4xl mb-3">✨</div>
        <h3 className="font-semibold text-foreground">No tasks found</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {searchQuery
            ? 'Try adjusting your search'
            : filter === 'completed'
            ? 'No completed tasks yet'
            : filter === 'active'
            ? 'All caught up! Create a new task to get started'
            : 'Create a new task to get started'}
        </p>
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="popLayout">
      <motion.div className="space-y-3" layout>
        {filteredTasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </motion.div>
    </AnimatePresence>
  );
};
