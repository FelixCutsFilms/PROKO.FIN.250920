import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Bookmark, Plus, Trash2, Clock, Edit2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { useAuthStore } from '@/store/authStore';
import { useSavedTasksStore } from '@/store/savedTasksStore';

interface SavedTasksDialogProps {
  onAddSavedTask: (text: string, durationInMinutes: number) => void;
}

export function SavedTasksDialog({ onAddSavedTask }: SavedTasksDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [editingTask, setEditingTask] = React.useState<{ id: string, text: string, duration: number } | null>(null);
  const { toast } = useToast();
  const { user } = useAuthStore();
  const { savedTasks, fetchSavedTasks, updateTask, deleteTask } = useSavedTasksStore();

  React.useEffect(() => {
    if (isOpen && user) {
      fetchSavedTasks();
    }
  }, [isOpen, user, fetchSavedTasks]);

  const handleUpdateTask = async () => {
    if (!editingTask) return;
    
    try {
      await updateTask(editingTask.id, editingTask.text, editingTask.duration);
      setEditingTask(null);
      toast({
        title: "Success",
        description: "Task updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update task",
        variant: "destructive",
      });
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTask(taskId);
      toast({
        title: "Success",
        description: "Task deleted successfully",
      });
      await fetchSavedTasks();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete task",
        variant: "destructive",
      });
    }
  };

  const formatDuration = (minutes: number) => {
    return `${minutes} min`;
  };

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full">
          <Bookmark className="mr-2 h-4 w-4" />
          Saved Tasks ({savedTasks.length})
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Saved Tasks</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-2">
            {savedTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-2 bg-secondary rounded-lg">
                <div className="flex items-center gap-2">
                  {editingTask?.id === task.id ? (
                    <div className="flex items-center gap-2">
                      <Input
                        value={editingTask.text}
                        onChange={(e) => setEditingTask({ 
                          ...editingTask, 
                          text: e.target.value 
                        })}
                        className="w-48"
                      />
                      <Input
                        type="number"
                        value={editingTask.duration}
                        onChange={(e) => setEditingTask({ 
                          ...editingTask, 
                          duration: Math.max(1, Math.min(999, Number(e.target.value))) 
                        })}
                        className="w-20"
                        min="1"
                        max="999"
                      />
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={handleUpdateTask}
                      >
                        Save
                      </Button>
                    </div>
                  ) : (
                    <>
                      <span className="truncate max-w-[200px]">{task.text}</span>
                      <div className="flex items-center text-sm text-muted-foreground whitespace-nowrap">
                        <Clock className="h-3 w-3 mr-1" />
                        {formatDuration(task.duration)}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 ml-1"
                          onClick={() => setEditingTask({ 
                            id: task.id,
                            text: task.text,
                            duration: task.duration
                          })}
                        >
                          <Edit2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => {
                      onAddSavedTask(task.text, task.duration);
                      setIsOpen(false);
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleDeleteTask(task.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            {savedTasks.length === 0 && (
              <p className="text-center text-muted-foreground">
                No saved tasks available
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}