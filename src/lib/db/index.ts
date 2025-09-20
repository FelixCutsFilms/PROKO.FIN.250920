import { supabase } from '../supabase';
import { Task, TomorrowTask } from '@/types';

export async function getSavedTasks(userId: string) {
  try {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .eq('is_saved', true);

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching saved tasks:', error);
    throw error;
  }
}

export async function saveTask(userId: string, task: Task) {
  try {
    const { error } = await supabase
      .from('tasks')
      .insert([{
        user_id: userId,
        text: task.text,
        timer_duration: task.timerDuration * 60,
        is_saved: true
      }]);

    if (error) throw error;
  } catch (error) {
    console.error('Error saving task:', error);
    throw error;
  }
}

export async function deleteTask(taskId: string) {
  try {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting task:', error);
    throw error;
  }
}

export async function getTomorrowTasks(userId: string) {
  try {
    const { data, error } = await supabase
      .from('tomorrow_tasks')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching tomorrow tasks:', error);
    throw error;
  }
}

export async function saveTomorrowTasks(userId: string, tasks: TomorrowTask[]) {
  try {
    // First delete existing tasks
    const { error: deleteError } = await supabase
      .from('tomorrow_tasks')
      .delete()
      .eq('user_id', userId);

    if (deleteError) throw deleteError;

    // Then insert new tasks
    if (tasks.length > 0) {
      const { error: insertError } = await supabase
        .from('tomorrow_tasks')
        .insert(
          tasks.map(task => ({
            user_id: userId,
            text: task.text,
            planned_time: task.plannedTime
          }))
        );

      if (insertError) throw insertError;
    }
  } catch (error) {
    console.error('Error saving tomorrow tasks:', error);
    throw error;
  }
}