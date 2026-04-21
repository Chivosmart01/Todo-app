'use client';

import React, { useMemo } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Circle, BarChart3 } from 'lucide-react';

const statCardClass =
  'border-border bg-background p-4 shadow-sm';

export const StatsPanel: React.FC = () => {
  const { tasks } = useTasks();

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const priorityCounts = {
      high: tasks.filter(t => !t.completed && t.priority === 'high').length,
      medium: tasks.filter(t => !t.completed && t.priority === 'medium').length,
      low: tasks.filter(t => !t.completed && t.priority === 'low').length,
    };

    return {
      total,
      completed,
      active,
      completionRate,
      priorityCounts,
    };
  }, [tasks]);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className={statCardClass}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Tasks</p>
            <p className="text-2xl font-bold text-foreground">{stats.total}</p>
          </div>
          <BarChart3 className="h-8 w-8 text-muted-foreground" />
        </div>
      </Card>

      <Card className={statCardClass}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-bold text-foreground">{stats.active}</p>
          </div>
          <Circle className="h-8 w-8 text-muted-foreground" />
        </div>
      </Card>

      <Card className={statCardClass}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-bold text-foreground">{stats.completed}</p>
          </div>
          <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
        </div>
      </Card>

      <Card className={statCardClass}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Completion Rate</p>
            <p className="text-2xl font-bold text-foreground">{stats.completionRate}%</p>
          </div>
          <div className="text-2xl"></div>
        </div>
      </Card>
    </div>
  );
};
