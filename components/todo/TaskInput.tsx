'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';
import { useTasks } from '@/hooks/useTasks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, X } from 'lucide-react';
import { TaskPriority, TaskTag } from '@/types/task';
import { TASK_PRIORITIES, TASK_TAGS } from '@/lib/constants';
import { TaskDatePicker } from './TaskDatePicker';

interface TaskInputProps {
  onTaskAdded?: () => void;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onTaskAdded }) => {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [selectedTags, setSelectedTags] = useState<TaskTag[]>([]);
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddTask = async () => {
    if (!title.trim()) return;

    setIsLoading(true);
    try {
      await addTask({
        title: title.trim(),
        priority,
        tags: selectedTags,
        completed: false,
        description: '',
        dueDate,
      });
      setTitle('');
      setPriority('medium');
      setSelectedTags([]);
      setDueDate(null);
      toast.success('Task created successfully');
      onTaskAdded?.();
    } catch (error) {
      console.error('Failed to add task:', error);
      toast.error('Failed to create task');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddTask();
    }
  };

  const toggleTag = (tag: TaskTag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="space-y-4 rounded-lg border border-border bg-background p-5 shadow-sm">
      <div className="space-y-2">
        <label htmlFor="task-title" className="text-sm font-semibold text-foreground">
          What&apos;s on your mind?
        </label>
        <Input
          id="task-title"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="text-base"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <div className="space-y-2">
          <label htmlFor="priority" className="text-sm font-medium">
            Priority
          </label>
          <Select value={priority} onValueChange={(v) => setPriority(v as TaskPriority)}>
            <SelectTrigger id="priority">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TASK_PRIORITIES.map(p => (
                <SelectItem key={p} value={p}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <TaskDatePicker value={dueDate} onChange={setDueDate} />

      <div className="space-y-2">
        <label className="text-sm font-medium">Tags</label>
        <div className="flex flex-wrap gap-2">
          {TASK_TAGS.map(tag => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? 'default' : 'outline'}
              className="cursor-pointer transition-all"
              onClick={() => toggleTag(tag)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') toggleTag(tag);
              }}
            >
              {tag.charAt(0).toUpperCase() + tag.slice(1)}
            </Badge>
          ))}
        </div>
      </div>

      <Button
        onClick={handleAddTask}
        disabled={!title.trim() || isLoading}
        size="lg"
        className="w-full"
      >
        <Plus className="mr-2 h-4 w-4" />
        {isLoading ? 'Adding...' : 'Add Task'}
      </Button>
    </div>
  );
};
