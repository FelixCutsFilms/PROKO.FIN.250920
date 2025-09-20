import { useCallback, useRef, useEffect } from 'react';
import { Task } from '@/types';
import { timerWorkerCode } from '@/lib/timerWorker';

interface TimerData {
  id: number;
  timeLeft: number;
  totalTimeSpent: number;
}

export function useTimer(
  tasks: Task[],
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
) {
  const workerRef = useRef<Worker | null>(null);
  const completionCallbackRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Create a blob containing the worker code
    const blob = new Blob([timerWorkerCode], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    workerRef.current = new Worker(workerUrl);

    // Handle messages from the worker
    workerRef.current.onmessage = (e) => {
      const { type, timers } = e.data;
      if (type === 'tick') {
        setTasks(prevTasks => {
          const updatedTasks = prevTasks.map(task => {
            const timerData = timers.find((t: TimerData) => t.id === task.id);
            if (timerData) {
              const newTimeLeft = timerData.timeLeft;
              // Check if timer just completed
              if (task.timeLeft > 0 && newTimeLeft <= 0 && completionCallbackRef.current) {
                completionCallbackRef.current();
              }
              return {
                ...task,
                timeLeft: newTimeLeft,
                totalTimeSpent: timerData.totalTimeSpent,
                isRunning: true,
                overTime: newTimeLeft < 0 ? Math.abs(newTimeLeft) : 0
              };
            }
            return task;
          });
          return updatedTasks;
        });
      }
    };

    // Cleanup
    return () => {
      if (workerRef.current) {
        workerRef.current.terminate();
        URL.revokeObjectURL(workerUrl);
      }
    };
  }, [setTasks]);

  const onTimerComplete = useCallback((callback: () => void) => {
    completionCallbackRef.current = callback;
  }, []);

  const startTimer = useCallback((id: number) => {
    const task = tasks.find(t => t.id === id);
    if (!task || !workerRef.current) return;

    workerRef.current.postMessage({
      type: 'start',
      payload: {
        id,
        timeLeft: task.timeLeft,
        timerDuration: task.timerDuration,
        totalTimeSpent: task.totalTimeSpent
      }
    });
  }, [tasks]);

  const pauseTimer = useCallback((id: number) => {
    if (!workerRef.current) return;

    workerRef.current.postMessage({
      type: 'pause',
      payload: { id }
    });

    setTasks(prevTasks => prevTasks.map(task =>
      task.id === id ? { ...task, isRunning: false } : task
    ));
  }, [setTasks]);

  const resetTimer = useCallback((id: number) => {
    if (!workerRef.current) return;

    workerRef.current.postMessage({
      type: 'reset',
      payload: { id }
    });

    setTasks(prevTasks => prevTasks.map(task =>
      task.id === id ? {
        ...task,
        timeLeft: task.timerDuration,
        totalTimeSpent: 0,
        overTime: 0,
        isRunning: false
      } : task
    ));
  }, [setTasks]);

  const completeTimer = useCallback((id: number) => {
    if (!workerRef.current) return;

    workerRef.current.postMessage({
      type: 'complete',
      payload: { id }
    });
  }, []);

  return {
    startTimer,
    pauseTimer,
    resetTimer,
    completeTimer,
    onTimerComplete
  };
}