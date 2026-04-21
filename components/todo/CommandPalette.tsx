'use client';

import React, { useState, useEffect } from 'react';
import { useTasks } from '@/hooks/useTasks';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Plus, Check, Trash2 } from 'lucide-react';
import { searchTasks } from '@/services/taskUtils';

export const CommandPalette: React.FC = () => {
  const { tasks, getTasks, addTask, completeTask, deleteTask } = useTasks();
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  // Open palette with ⌘K or Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen(o => !o);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleNewTask = async () => {
    if (!searchValue.trim()) return;
    
    await addTask({
      title: searchValue.trim(),
      priority: 'medium',
      tags: [],
      completed: false,
      description: '',
    });
    
    setSearchValue('');
    setOpen(false);
  };

  const filteredTasks = searchTasks(getTasks(), searchValue);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput
        placeholder="Search tasks or create new..."
        value={searchValue}
        onValueChange={setSearchValue}
      />
      <CommandList>
        <CommandEmpty>
          {searchValue ? (
            <div className="py-6 text-center text-sm">
              <button
                onClick={handleNewTask}
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                <Plus className="h-4 w-4" />
                Create &quot;{searchValue}&quot;
              </button>
            </div>
          ) : (
            <p className="text-center text-sm text-muted-foreground py-6">
              No results found. Type to create a new task.
            </p>
          )}
        </CommandEmpty>

        {!searchValue && (
          <CommandGroup heading="Quick Actions">
            <CommandItem
              onSelect={handleNewTask}
              disabled={!searchValue}
            >
              <Plus className="mr-2 h-4 w-4" />
              <span>New Task</span>
            </CommandItem>
          </CommandGroup>
        )}

        {filteredTasks.length > 0 && (
          <CommandGroup heading="Tasks">
            {filteredTasks.slice(0, 5).map(task => (
              <CommandItem
                key={task.id}
                onSelect={() => {
                  completeTask(task.id);
                  setOpen(false);
                }}
              >
                <Check className="mr-2 h-4 w-4" />
                <span className={task.completed ? 'line-through opacity-50' : ''}>
                  {task.title}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>

      <div className="border-t px-2 py-2 text-xs text-muted-foreground">
        <kbd className="pointer-events-none inline-flex h-6 select-none items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>
      </div>
    </CommandDialog>
  );
};
