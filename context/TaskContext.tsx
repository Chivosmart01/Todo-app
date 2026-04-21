'use client';

import React, { createContext, useReducer, useEffect, useCallback, ReactNode } from 'react';
import { Task, TaskContextType, TaskFilter, TaskSort } from '@/types/task';
import { storage } from '@/services/storage';
import { filterTasks, sortTasks } from '@/services/taskUtils';

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  deletedTask: Task | null;
  deletedTaskTime: number | null;
}

type TaskAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'COMPLETE_TASK'; payload: Task }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'STORE_DELETED'; payload: { task: Task; time: number } }
  | { type: 'RESTORE_DELETED'; payload: Task };

const initialState: TaskState = {
  tasks: [],
  loading: true,
  error: null,
  deletedTask: null,
  deletedTaskTime: null,
};

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, loading: false, error: null };
    
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks], error: null };
    
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t),
        error: null,
      };
    
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload),
        error: null,
      };
    
    case 'COMPLETE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t),
        error: null,
      };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'STORE_DELETED':
      return {
        ...state,
        deletedTask: action.payload.task,
        deletedTaskTime: action.payload.time,
      };
    
    case 'RESTORE_DELETED':
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
        deletedTask: null,
        deletedTaskTime: null,
      };
    
    default:
      return state;
  }
};

export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Initialize tasks from storage
  useEffect(() => {
    const initializeTasks = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const tasks = await storage.getTasks();
        dispatch({ type: 'SET_TASKS', payload: tasks });
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to load tasks' });
        console.error('Failed to load tasks:', error);
      }
    };

    initializeTasks();
  }, []);

  // Persist tasks whenever they change
  useEffect(() => {
    if (!state.loading) {
      storage.saveTasks(state.tasks).catch(error => {
        dispatch({ type: 'SET_ERROR', payload: 'Failed to save tasks' });
        console.error('Failed to save tasks:', error);
      });
    }
  }, [state.tasks, state.loading]);

  const addTask = useCallback(async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
    return newTask;
  }, []);

  const updateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    const task = state.tasks.find(t => t.id === id);
    if (!task) throw new Error('Task not found');
    
    const updatedTask: Task = {
      ...task,
      ...updates,
      id: task.id,
      createdAt: task.createdAt,
      updatedAt: new Date(),
    };
    dispatch({ type: 'UPDATE_TASK', payload: updatedTask });
    return updatedTask;
  }, [state.tasks]);

  const deleteTask = useCallback(async (id: string) => {
    const task = state.tasks.find(t => t.id === id);
    if (task) {
      dispatch({ type: 'STORE_DELETED', payload: { task, time: Date.now() } });
      dispatch({ type: 'DELETE_TASK', payload: id });
    }
  }, [state.tasks]);

  const completeTask = useCallback(async (id: string) => {
    const task = state.tasks.find(t => t.id === id);
    if (!task) throw new Error('Task not found');
    
    const completedTask: Task = {
      ...task,
      completed: !task.completed,
      updatedAt: new Date(),
    };
    dispatch({ type: 'COMPLETE_TASK', payload: completedTask });
    return completedTask;
  }, [state.tasks]);

  const getTasks = useCallback((filter: TaskFilter = 'all', sort: TaskSort = 'date') => {
    let result = filterTasks(state.tasks, filter);
    result = sortTasks(result, sort);
    return result;
  }, [state.tasks]);

  const undoDelete = useCallback(async () => {
    if (state.deletedTask) {
      dispatch({ type: 'RESTORE_DELETED', payload: state.deletedTask });
    }
  }, [state.deletedTask]);

  const value: TaskContextType = {
    tasks: state.tasks,
    loading: state.loading,
    error: state.error,
    addTask,
    updateTask,
    deleteTask,
    completeTask,
    getTasks,
    undoDelete,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
