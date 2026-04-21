'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { TaskFilter, TaskSort } from '@/types/task';
import { TASK_TAGS } from '@/lib/constants';
import { X } from 'lucide-react';

interface FiltersPanelProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  sort: TaskSort;
  onSortChange: (sort: TaskSort) => void;
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
}

export const FiltersPanel: React.FC<FiltersPanelProps> = ({
  filter,
  onFilterChange,
  sort,
  onSortChange,
  selectedTags,
  onTagToggle,
}) => {
  return (
    <div className="space-y-4 rounded-lg border border-border bg-background p-4 shadow-sm">
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">Status</legend>
        <ButtonGroup role="group" aria-label="Task status filters">
          {(['all', 'active', 'completed'] as const).map(f => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => onFilterChange(f)}
              aria-pressed={filter === f}
              role="button"
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Button>
          ))}
        </ButtonGroup>
      </fieldset>

      <div className="space-y-2">
        <label htmlFor="sort-select" className="text-sm font-semibold text-foreground">Sort by</label>
        <Select value={sort} onValueChange={(v) => onSortChange(v as TaskSort)}>
          <SelectTrigger id="sort-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Most Recent</SelectItem>
            <SelectItem value="priority">Priority</SelectItem>
            <SelectItem value="alphabetical">Alphabetical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">Tags</legend>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Tag filters">
          {TASK_TAGS.map(tag => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? 'default' : 'outline'}
              className="cursor-pointer transition-all"
              onClick={() => onTagToggle(tag)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onTagToggle(tag);
                }
              }}
              aria-pressed={selectedTags.includes(tag)}
              aria-label={`Toggle ${tag} filter`}
            >
              {tag.charAt(0).toUpperCase() + tag.slice(1)}
              {selectedTags.includes(tag) && (
                <X className="ml-1 h-3 w-3" />
              )}
            </Badge>
          ))}
        </div>
      </fieldset>
    </div>
  );
};
