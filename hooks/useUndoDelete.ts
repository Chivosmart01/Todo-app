'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useTasks } from './useTasks';
import { UNDO_TIMEOUT } from '@/lib/constants';

export const useUndoDelete = () => {
  const { undoDelete } = useTasks();
  const undoTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clearUndo = useCallback(() => {
    if (undoTimeoutRef.current) {
      clearTimeout(undoTimeoutRef.current);
      undoTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearUndo();
  }, [clearUndo]);

  const handleUndo = useCallback(async () => {
    clearUndo();
    await undoDelete();
  }, [undoDelete, clearUndo]);

  const setupUndoTimer = useCallback(() => {
    clearUndo();
    undoTimeoutRef.current = setTimeout(() => {
      undoTimeoutRef.current = null;
    }, UNDO_TIMEOUT);
  }, [clearUndo]);

  return { handleUndo, setupUndoTimer, clearUndo };
};
