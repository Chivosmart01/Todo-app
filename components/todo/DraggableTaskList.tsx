'use client';

import React, { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useTasks } from '@/hooks/useTasks';
import { Task, TaskFilter, TaskSort } from '@/types/task';
import { searchTasks } from '@/services/taskUtils';
import { TaskCard } from './TaskCard';

interface DraggableTaskListProps {
  filter: TaskFilter;
  sort: TaskSort;
  searchQuery: string;
}

const SortableTaskItem = ({ task }: { task: Task }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard task={task} />
    </div>
  );
};

export const DraggableTaskList: React.FC<DraggableTaskListProps> = ({
  filter,
  sort,
  searchQuery,
}) => {
  const { getTasks, updateTask, loading } = useTasks();
  
  const [tasks, setTasks] = React.useState<Task[]>([]);

  // Sync with context tasks
  React.useEffect(() => {
    const contextTasks = getTasks(filter, sort);
    const filtered = searchTasks(contextTasks, searchQuery);
    setTasks(filtered);
  }, [getTasks, filter, sort, searchQuery]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex(t => t.id === active.id);
      const newIndex = tasks.findIndex(t => t.id === over.id);

      const newTasks = arrayMove(tasks, oldIndex, newIndex);
      setTasks(newTasks);

      // Persist the new order
      for (let i = 0; i < newTasks.length; i++) {
        const task = newTasks[i];
        if (task) {
          await updateTask(task.id, {
            ...task,
            updatedAt: new Date(),
          });
        }
      }
    }
  };

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 rounded-lg border border-border bg-background animate-pulse" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background px-4 py-12 text-center"
      >
        <h3 className="font-semibold text-foreground">No tasks found</h3>
        <p className="text-sm text-muted-foreground mt-1">
          {searchQuery
            ? 'Try adjusting your search'
            : 'Create a new task to get started'}
        </p>
      </motion.div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <AnimatePresence mode="popLayout">
          <motion.div className="space-y-3" layout>
            {tasks.map(task => (
              <SortableTaskItem key={task.id} task={task} />
            ))}
          </motion.div>
        </AnimatePresence>
      </SortableContext>
    </DndContext>
  );
};
