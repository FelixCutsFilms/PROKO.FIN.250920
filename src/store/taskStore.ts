import { create } from 'zustand';
import { TomorrowTask } from '@/types';
import { useAuthStore } from '@/store/authStore';
import { supabase } from '@/lib/supabase';

interface TaskState {
  tomorrowTasks: TomorrowTask[];
  saveTomorrowTasks: (tasks: TomorrowTask[]) => Promise<void>;
  getTomorrowTasks: () => Promise<TomorrowTask[] | null>;
}

export const useTaskStore = create<TaskState>(() => ({
  tomorrowTasks: [],

  getTomorrowTasks: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return null;

    try {
      const { data: tasks, error } = await supabase
        .from('tomorrow_tasks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true });

      if (error) throw error;

      return tasks.map(task => ({
        id: task.id,
        text: task.text,
        plannedTime: task.planned_time
      }));
    } catch (error) {
      console.error('Error fetching tomorrow tasks:', error);
      return null;
    }
  },

  saveTomorrowTasks: async (tasks: TomorrowTask[]) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const { error: deleteError } = await supabase
        .from('tomorrow_tasks')
        .delete()
        .eq('user_id', user.id);

      if (deleteError) throw deleteError;

      if (tasks.length > 0) {
        const { error: insertError } = await supabase
          .from('tomorrow_tasks')
          .insert(
            tasks.map(task => ({
              user_id: user.id,
              text: task.text,
              planned_time: task.plannedTime
            }))
          );

        if (insertError) throw insertError;
      }
    } catch (error) {
      console.error('Error saving tomorrow tasks:', error);
    }
  }
}));