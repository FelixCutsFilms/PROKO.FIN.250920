import { FC, memo } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, Plus } from 'lucide-react';
import { SubTask } from '@/types';

interface SubTaskListProps {
  subTasks: SubTask[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onAdd: (text: string) => void;
  inputValue: string;
  onInputChange: (value: string) => void;
}

// Memoize individual subtask to prevent unnecessary re-renders
const SubTaskItem = memo(({ 
  subTask, 
  onToggle, 
  onDelete 
}: { 
  subTask: SubTask; 
  onToggle: (id: number) => void; 
  onDelete: (id: number) => void; 
}) => (
  <div className="flex items-center gap-2">
    <div className="flex items-center space-x-2">
      <Checkbox
        id={`subtask-${subTask.id}`}
        checked={subTask.completed}
        onCheckedChange={() => onToggle(subTask.id)}
        className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
      />
      <label
        htmlFor={`subtask-${subTask.id}`}
        className={`text-sm select-none ${subTask.completed ? 'line-through text-gray-500' : ''}`}
      >
        {subTask.text}
      </label>
    </div>
    <Button
      variant="ghost"
      size="icon"
      onClick={() => onDelete(subTask.id)}
      className="h-6 w-6 hover:bg-gray-200 ml-auto"
    >
      <Trash2 className="h-3 w-3" />
    </Button>
  </div>
));

SubTaskItem.displayName = 'SubTaskItem';

export const SubTaskList: FC<SubTaskListProps> = memo(({
  subTasks,
  onToggle,
  onDelete,
  onAdd,
  inputValue,
  onInputChange
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      onAdd(inputValue.trim());
    }
  };

  return (
    <div className="ml-10 mt-2 space-y-2">
      {subTasks.map((subTask) => (
        <SubTaskItem
          key={subTask.id}
          subTask={subTask}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
      <div className="flex items-center gap-2">
        <Input
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Add subtask"
          className="h-8 text-sm"
          onKeyPress={handleKeyPress}
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => inputValue.trim() && onAdd(inputValue.trim())}
          className="h-8 w-8"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
});

SubTaskList.displayName = 'SubTaskList';