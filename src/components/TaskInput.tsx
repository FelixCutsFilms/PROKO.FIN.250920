import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TaskInputProps {
  onAddTask: (text: string, duration: number) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
  const [newTask, setNewTask] = useState('');
  const [newTimerDuration, setNewTimerDuration] = useState(25);

  const handleAddTask = () => {
    if (newTask.trim() !== '') {
      onAddTask(newTask, newTimerDuration);
      setNewTask('');
      setNewTimerDuration(25);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mb-8">
      <Input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter new task"
        className="flex-1 min-w-[200px]"
        onKeyPress={(e) => {
          if (e.key === 'Enter') {
            handleAddTask();
          }
        }}
      />
      <div className="flex items-center gap-2">
        <Input
          type="number"
          value={newTimerDuration}
          onChange={(e) => setNewTimerDuration(Math.max(1, Math.min(999, Number(e.target.value))))}
          className="w-16 text-center"
          min="1"
          max="999"
        />
        <span className="text-xs text-muted-foreground whitespace-nowrap">min</span>
        <Button onClick={handleAddTask}>Add</Button>
      </div>
    </div>
  );
}