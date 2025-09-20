import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trophy, UserPlus } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

interface CompletionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onPlanTomorrow: () => void;
  onRegister: () => void;
}

export function CompletionDialog({ isOpen, onClose, onPlanTomorrow, onRegister }: CompletionDialogProps) {
  const { user } = useAuthStore();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-center flex items-center justify-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Congratulations!
          </DialogTitle>
        </DialogHeader>
        <div className="text-center space-y-4">
          <p className="text-lg">You've completed all tasks for today! 🎉</p>
          {user ? (
            <>
              <p className="text-gray-600">
                Great job staying focused and productive. Would you like to plan your tasks for tomorrow?
              </p>
              <div className="flex flex-col gap-2">
                <Button onClick={() => {
                  onPlanTomorrow();
                  onClose();
                }}>
                  Plan Tomorrow's Tasks
                </Button>
                <Button variant="outline" onClick={onClose}>
                  Maybe Later
                </Button>
              </div>
            </>
          ) : (
            <>
              <p className="text-gray-600">
                Register now to save your tasks and plan ahead for tomorrow!
              </p>
              <div className="flex flex-col gap-2">
                <Button 
                  onClick={() => {
                    onClose();
                    onRegister();
                  }} 
                  className="flex items-center justify-center gap-2"
                >
                  <UserPlus className="h-4 w-4" />
                  Register Now
                </Button>
                <Button variant="outline" onClick={onClose}>
                  Maybe Later
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}