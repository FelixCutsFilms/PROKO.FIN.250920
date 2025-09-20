import { FC, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Calendar, Clock, Trash2, ArrowRight } from 'lucide-react';
import { TomorrowTask } from '@/types';

interface TomorrowTaskDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  tomorrowTasks: TomorrowTask[];
  onAddTask: (text: string, duration: number) => void;
  onRemoveTask: (id: number) => void;
  formatTime: (seconds: number) => string;
  onMoveToToday: (task: TomorrowTask) => void;
}

export const TomorrowTaskDialog: FC<TomorrowTaskDialogProps> = ({
  isOpen,
  onOpenChange,
  tomorrowTasks,
  onAddTask,
  onRemoveTask,
  formatTime,
  onMoveToToday
}) => {
  const [newTask, setNewTask] = useState('');
  const [newTaskTime, setNewTaskTime] = useState(25);

  const handleAddTask = () => {
    if (newTask.trim()) {
      onAddTask(newTask, newTaskTime);
      setNewTask('');
      setNewTaskTime(25);
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full">
            <Calendar className="mr-2 h-4 w-4" />
            Tasks for Tomorrow ({tomorrowTasks.length})
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tasks for Tomorrow</DialogTitle>
            <DialogDescription>
              Plan your tasks for the next day.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-2">
              <Input
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Enter new task"
                className="flex-grow"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && newTask.trim()) {
                    handleAddTask();
                  }
                }}
              />
              <Input
                type="number"
                value={newTaskTime}
                onChange={(e) => setNewTaskTime(Math.max(1, Math.min(999, Number(e.target.value))))}
                className="w-16 text-center"
                min="1"
                max="999"
              />
              <span className="text-xs text-muted-foreground">min</span>
              <Button onClick={handleAddTask}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              {tomorrowTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-2 bg-secondary rounded-lg">
                  <span>{task.text}</span>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{formatTime(task.plannedTime * 60)}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onMoveToToday(task)}
                      title="Move to today"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => onRemoveTask(task.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};