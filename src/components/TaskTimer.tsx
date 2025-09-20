import { FC } from 'react';
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from 'lucide-react';

interface TaskTimerProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  timeDisplay: string;
  completed: boolean;
}

export const TaskTimer: FC<TaskTimerProps> = ({
  isRunning,
  onStart,
  onPause,
  onReset,
  timeDisplay,
  completed
}) => {
  return (
    <div className="flex items-center justify-between mt-2">
      <div className="text-xl font-bold">
        {timeDisplay}
      </div>
      <div className="space-x-2">
        {!completed && (
          isRunning ? (
            <Button 
              size="icon" 
              onClick={onPause}
              className="hover:bg-gray-200"
            >
              <Pause className="h-4 w-4" />
            </Button>
          ) : (
            <Button 
              size="icon" 
              onClick={onStart}
              className="hover:bg-gray-200"
            >
              <Play className="h-4 w-4" />
            </Button>
          )
        )}
        <Button 
          size="icon" 
          onClick={onReset}
          className="hover:bg-gray-200"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};