'use client';

import React, { useState } from 'react';
import { TaskInput } from '@/components/todo/TaskInput';
import { TaskList } from '@/components/todo/TaskList';
import { DraggableTaskList } from '@/components/todo/DraggableTaskList';
import { SearchBar } from '@/components/todo/SearchBar';
import { FiltersPanel } from '@/components/todo/FiltersPanel';
import { StatsPanel } from '@/components/todo/StatsPanel';
import { CommandPalette } from '@/components/todo/CommandPalette';
import { KeyboardShortcuts } from '@/components/todo/KeyboardShortcuts';
import { TaskFilter, TaskSort } from '@/types/task';

export default function Home() {
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [sort, setSort] = useState<TaskSort>('date');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [draggableMode, setDraggableMode] = useState(false);

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <CommandPalette />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              My Tasks
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Stay organized and boost your productivity
            </p>
          </div>
 
        </div>

        {/* Stats */}
        <div className="mb-8">
          <StatsPanel />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <FiltersPanel
              filter={filter}
              onFilterChange={setFilter}
              sort={sort}
              onSortChange={setSort}
              selectedTags={selectedTags}
              onTagToggle={handleTagToggle}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <TaskInput />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search your tasks..."
                />
                <button
                  onClick={() => setDraggableMode(!draggableMode)}
                  className="px-3 py-2 rounded-md border border-border hover:bg-muted text-sm font-medium transition-colors"
                  title={draggableMode ? 'Drag and drop enabled' : 'Click to enable drag and drop'}
                >
                  {draggableMode ? '🎯 Drag' : '📋 List'}
                </button>
              </div>
              
              {draggableMode ? (
                <DraggableTaskList
                  filter={filter}
                  sort={sort}
                  searchQuery={searchQuery}
                />
              ) : (
                <TaskList
                  filter={filter}
                  sort={sort}
                  searchQuery={searchQuery}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
