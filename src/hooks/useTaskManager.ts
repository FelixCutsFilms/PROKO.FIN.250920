import { useState, useCallback, useEffect } from 'react';
import { Task } from '@/types';
import { useTimer } from './useTimer';
import useSound from 'use-sound';

export function useTaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [play] = useSound('/sounds/completion.mp3', { volume: 0.5 });
  const { startTimer, pauseTimer, resetTimer, completeTimer, onTimerComplete } = useTimer(tasks, setTasks);

  // Handle timer completion
  useEffect(() => {
    onTimerComplete(() => {
      try {
        play();
      } catch (error) {
        console.warn('Could not play completion sound:', error);
      }
    });
  }, [play, onTimerComplete]);

  const addTask = useCallback((text: string, duration: number) => {
    const task: Task = {
      id: Date.now(),
      text,
      completed: false,
      timerDuration: duration * 60,
      timeLeft: duration * 60,
      isRunning: false,
      totalTimeSpent: 0,
      subTasks: [],
      overTime: 0
    };
    setTasks(prev => [...prev, task]);
  }, []);

  const toggleTaskCompletion = useCallback((id: number) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? {
        ...task,
        completed: !task.completed,
        isRunning: false, // Ensure timer stops when completing task
        timeLeft: task.timeLeft,
        totalTimeSpent: task.totalTimeSpent,
        overTime: task.overTime
      } : task
    ));
    
    // Make sure to stop the timer in the worker when completing a task
    pauseTimer(id);
    completeTimer(id);
  }, [pauseTimer, completeTimer]);

  const deleteTask = useCallback((id: number) => {
    // Make sure to stop the timer before deleting
    pauseTimer(id);
    completeTimer(id);
    setTasks(prev => prev.filter(task => task.id !== id));
  }, [pauseTimer, completeTimer]);

  const handleStartTimer = useCallback((id: number) => {
    startTimer(id);
  }, [startTimer]);

  const handlePauseTimer = useCallback((id: number) => {
    pauseTimer(id);
  }, [pauseTimer]);

  const handleResetTimer = useCallback((id: number) => {
    resetTimer(id);
  }, [resetTimer]);

  const toggleSubTask = useCallback((taskId: number, subTaskId: number) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task;
      
      return {
        ...task,
        subTasks: task.subTasks.map(subTask => 
          subTask.id === subTaskId 
            ? { ...subTask, completed: !subTask.completed }
            : subTask
        )
      };
    }));
  }, []);

  const deleteSubTask = useCallback((taskId: number, subTaskId: number) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task;
      
      return {
        ...task,
        subTasks: task.subTasks.filter(subTask => subTask.id !== subTaskId)
      };
    }));
  }, []);

  const addSubTask = useCallback((taskId: number, text: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId) return task;
      
      return {
        ...task,
        subTasks: [...task.subTasks, {
          id: Date.now(),
          text,
          completed: false
        }]
      };
    }));
  }, []);

  return {
    tasks,
    addTask,
    toggleTaskCompletion,
    deleteTask,
    startTimer: handleStartTimer,
    pauseTimer: handlePauseTimer,
    resetTimer: handleResetTimer,
    toggleSubTask,
    deleteSubTask,
    addSubTask
  };
}