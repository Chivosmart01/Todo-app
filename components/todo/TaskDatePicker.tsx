'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, X } from 'lucide-react';
import { formatDate } from '@/services/taskUtils';

interface TaskDatePickerProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
}

export const TaskDatePicker: React.FC<TaskDatePickerProps> = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value ? new Date(e.target.value) : null;
    onChange(date);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
  };

  const formattedDate = value ? value.toISOString().split('T')[0] : '';

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Due Date (Optional)</label>
      <div className="relative">
        <input
          type="date"
          value={formattedDate}
          onChange={handleDateChange}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Select due date"
        />
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
            aria-label="Clear due date"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
      {value && (
        <p className="text-xs text-muted-foreground">
          Due: {formatDate(value)}
        </p>
      )}
    </div>
  );
};
