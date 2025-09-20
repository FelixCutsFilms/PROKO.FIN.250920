import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from './authStore';

interface SavedTask {
  id: string;
  text: string;
  duration: number;
}

interface SavedTasksState {
  savedTasks: SavedTask[];
  fetchSavedTasks: () => Promise<void>;
  saveTask: (text: string, duration: number) => Promise<void>;
  updateTask: (id: string, text: string, duration: number) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

export const useSavedTasksStore = create<SavedTasksState>((set) => ({
  savedTasks: [],

  fetchSavedTasks: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('saved_tasks')
        .select('id, text, duration')
        .eq('user_id', user.id)
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching saved tasks:', error);
        throw error;
      }

      set({ 
        savedTasks: (data || []).map(task => ({
          id: task.id.toString(),
          text: task.text,
          duration: task.duration
        }))
      });
    } catch (error) {
      console.error('Error fetching saved tasks:', error);
      throw error;
    }
  },

  saveTask: async (text: string, duration: number) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('saved_tasks')
        .insert({
          user_id: user.id,
          text,
          duration
        })
        .select('id, text, duration')
        .single();

      if (error) {
        console.error('Error saving task:', error);
        throw error;
      }

      if (data) {
        set(state => ({
          savedTasks: [...state.savedTasks, {
            id: data.id.toString(),
            text: data.text,
            duration: data.duration
          }]
        }));
      }
    } catch (error) {
      console.error('Error saving task:', error);
      throw error;
    }
  },

  updateTask: async (id: string, text: string, duration: number) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const { error } = await supabase
        .from('saved_tasks')
        .update({
          text,
          duration
        })
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) {
        console.error('Error updating task:', error);
        throw error;
      }

      set(state => ({
        savedTasks: state.savedTasks.map(task =>
          task.id === id ? { ...task, text, duration } : task
        )
      }));
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  },

  deleteTask: async (id: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const { error } = await supabase
        .from('saved_tasks')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) {
        console.error('Error deleting task:', error);
        throw error;
      }

      set(state => ({
        savedTasks: state.savedTasks.filter(task => task.id !== id)
      }));
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }
}));