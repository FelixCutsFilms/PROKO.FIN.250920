import { FC, useCallback, memo } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Play, Pause, RotateCcw, Clock, Bookmark, ChevronDown, ChevronUp } from 'lucide-react';
import { Task } from '@/types';
import { Checkbox } from "@/components/ui/checkbox";
import { SubTaskList } from './SubTaskList';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useSavedTasksStore } from '@/store/savedTasksStore';
import { useToast } from '@/components/ui/use-toast';

interface TaskListProps {
  tasks: Task[];
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
  onStartTimer: (id: number) => void;
  onPauseTimer: (id: number) => void;
  onResetTimer: (id: number) => void;
  formatTime: (seconds: number) => string;
  toggleSubTask: (taskId: number, subTaskId: number) => void;
  deleteSubTask: (taskId: number, subTaskId: number) => void;
  addSubTask: (taskId: number, text: string) => void;
}

export const TaskList: FC<TaskListProps> = memo(({
  tasks,
  onToggleComplete,
  onDelete,
  onStartTimer,
  onPauseTimer,
  onResetTimer,
  formatTime,
  toggleSubTask,
  deleteSubTask,
  addSubTask
}) => {
  const [expandedTasks, setExpandedTasks] = useState<number[]>([]);
  const [subTaskInputs, setSubTaskInputs] = useState<{ [key: number]: string }>({});
  const { user } = useAuthStore();
  const { saveTask } = useSavedTasksStore();
  const { toast } = useToast();

  const toggleExpand = useCallback((taskId: number) => {
    setExpandedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  }, []);

  const handleSaveTask = useCallback(async (task: Task) => {
    if (!user) return;
    try {
      await saveTask(task.text, Math.round(task.timerDuration / 60));
      toast({
        title: "Success",
        description: "Task saved successfully",
      });
    } catch (error) {
      console.error('Error saving task:', error);
      toast({
        title: "Error",
        description: "Failed to save task",
        variant: "destructive",
      });
    }
  }, [user, saveTask, toast]);

  return (
    <div className="space-y-4">
      {tasks.map((task) => {
        const timeDisplay = task.isRunning ? task.timeLeft : (task.completed ? task.totalTimeSpent : task.timeLeft);
        const isOvertime = !task.completed && task.timeLeft <= 0;
        const isExpanded = expandedTasks.includes(task.id);
        
        return (
          <Card 
            key={task.id} 
            className={`transition-colors duration-200 hover:bg-gray-50 group
              ${task.completed ? 'bg-green-50' : ''}
              ${isOvertime ? 'bg-red-50' : ''}`}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 flex-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => toggleExpand(task.id)}
                  >
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                  <Checkbox
                    checked={task.completed}
                    onCheckedChange={() => onToggleComplete(task.id)}
                  />
                  <span className={task.completed ? 'line-through text-gray-500' : ''}>
                    {task.text}
                  </span>
                  {task.completed && (
                    <div className="text-sm text-gray-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatTime(task.totalTimeSpent)}
                    </div>
                  )}
                  {isOvertime && !task.completed && task.isRunning && (
                    <span className="text-sm text-red-500">
                      (+{formatTime(Math.abs(task.timeLeft))})
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {user && (
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleSaveTask(task)}
                      className="h-8 w-8"
                      title="Save task"
                    >
                      <Bookmark className="h-4 w-4" />
                    </Button>
                  )}
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => onDelete(task.id)}
                    className="h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {isExpanded && (
                <SubTaskList
                  subTasks={task.subTasks}
                  onToggle={(id) => toggleSubTask(task.id, id)}
                  onDelete={(id) => deleteSubTask(task.id, id)}
                  onAdd={(text) => {
                    addSubTask(task.id, text);
                    setSubTaskInputs(prev => ({ ...prev, [task.id]: '' }));
                  }}
                  inputValue={subTaskInputs[task.id] || ''}
                  onInputChange={(value) => 
                    setSubTaskInputs(prev => ({ ...prev, [task.id]: value }))
                  }
                />
              )}

              <div className="flex items-center justify-between mt-4 bg-gray-50 p-4 rounded-lg">
                <div className="text-2xl font-mono font-bold text-gray-900">
                  {formatTime(timeDisplay)}
                </div>
                <div className="space-x-2">
                  {!task.completed && (
                    task.isRunning ? (
                      <Button 
                        variant="outline"
                        size="icon" 
                        onClick={() => onPauseTimer(task.id)}
                      >
                        <Pause className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button 
                        variant="outline"
                        size="icon" 
                        onClick={() => onStartTimer(task.id)}
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    )
                  )}
                  <Button 
                    variant="outline"
                    size="icon" 
                    onClick={() => onResetTimer(task.id)}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
});

TaskList.displayName = 'TaskList';