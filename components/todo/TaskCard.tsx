'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useTasks } from '@/hooks/useTasks';
import { useUndoDelete } from '@/hooks/useUndoDelete';
import { Task } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Trash2, AlertCircle, Clock } from 'lucide-react';
import { PRIORITY_COLORS, TAG_COLORS } from '@/lib/constants';
import { formatDate, isTaskOverdue, isTaskDueSoon } from '@/services/taskUtils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface TaskCardProps {
  task: Task;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { completeTask, deleteTask } = useTasks();
  const { handleUndo, setupUndoTimer } = useUndoDelete();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggleComplete = async () => {
    try {
      await completeTask(task.id);
      const msg = task.completed ? 'Marked as incomplete' : 'Marked as complete';
      toast.success(msg);
    } catch (error) {
      console.error('Failed to toggle task:', error);
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTask(task.id);
      setupUndoTimer();
      toast.success('Task deleted', {
        action: {
          label: 'Undo',
          onClick: handleUndo,
        },
      });
    } catch (error) {
      console.error('Failed to delete task:', error);
      toast.error('Failed to delete task');
    } finally {
      setIsDeleting(false);
    }
  };

  const overdue = isTaskOverdue(task);
  const dueSoon = isTaskDueSoon(task);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className={`flex items-start gap-3 rounded-lg border border-border bg-background p-4 transition-all ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={handleToggleComplete}
        className="mt-1"
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />

      <div className="flex-1 min-w-0">
        <div className={`text-sm font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
          {task.title}
        </div>

        {task.description && (
          <div className={`mt-1 text-sm ${task.completed ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
            {task.description}
          </div>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Badge variant="outline" className={PRIORITY_COLORS[task.priority]}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </Badge>

          {task.tags.map(tag => (
            <Badge key={tag} className={TAG_COLORS[tag]}>
              {tag.charAt(0).toUpperCase() + tag.slice(1)}
            </Badge>
          ))}

          {task.dueDate && (
            <div className={`flex items-center gap-1 text-xs font-medium ${
              overdue
                ? 'text-red-600 dark:text-red-400'
                : dueSoon
                ? 'text-orange-600 dark:text-orange-400'
                : 'text-muted-foreground'
            }`}>
              {overdue && <AlertCircle className="h-3 w-3" />}
              {!overdue && dueSoon && <Clock className="h-3 w-3" />}
              {overdue ? 'Overdue' : formatDate(task.dueDate)}
            </div>
          )}
        </div>
      </div>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            aria-label={`Delete "${task.title}"`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete task?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete &quot;{task.title}&quot;? You can undo this action.
          </AlertDialogDescription>
          <div className="flex justify-end gap-3">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};
