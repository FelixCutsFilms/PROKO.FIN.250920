import type { User } from '@supabase/supabase-js';

export interface SubTask {
  id: number;
  text: string;
  completed: boolean;
}

export interface Task {
  id: number;
  text: string;
  completed: boolean;
  timerDuration: number;
  timeLeft: number;
  isRunning: boolean;
  totalTimeSpent: number;
  subTasks: SubTask[];
  overTime: number;
}

export interface TomorrowTask {
  id: number;
  text: string;
  plannedTime: number;
}

export type { User };