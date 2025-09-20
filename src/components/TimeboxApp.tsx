import { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { TaskList } from './TaskList';
import { TaskInput } from './TaskInput';
import { SavedTasksDialog } from './SavedTasksDialog';
import { TomorrowTaskDialog } from './TomorrowTaskDialog';
import { AuthDialog } from './auth/AuthDialog';
import { CookieConsentBanner } from './CookieConsent';
import { Legal } from './Legal';
import { Footer } from './Footer';
import { FeedbackDialog } from './FeedbackDialog';
import { useTaskManager } from '@/hooks/useTaskManager';
import { formatTime } from '@/lib/utils/timer';
import { CompletionDialog } from './CompletionDialog';
import { useAuthStore } from '@/store/authStore';
import { useTaskStore } from '@/store/taskStore';
import { TomorrowTask } from '@/types';
import { useSavedTasksStore } from '@/store/savedTasksStore';

export function TimeboxApp() {
  const [showCompletionDialog, setShowCompletionDialog] = useState(false);
  const [hasShownCompletionDialog, setHasShownCompletionDialog] = useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [showTomorrowDialog, setShowTomorrowDialog] = useState(false);
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [tomorrowTasks, setTomorrowTasks] = useState<TomorrowTask[]>([]);
  const {
    tasks,
    addTask,
    toggleTaskCompletion,
    deleteTask,
    startTimer,
    pauseTimer,
    resetTimer,
    toggleSubTask,
    deleteSubTask,
    addSubTask
  } = useTaskManager();
  const { user } = useAuthStore();
  const taskStore = useTaskStore();
  const { fetchSavedTasks } = useSavedTasksStore();

  // Reset completion dialog state when tasks change
  useEffect(() => {
    if (tasks.length === 0) {
      setHasShownCompletionDialog(false);
    }
  }, [tasks.length]);

  // Fetch saved tasks when user logs in
  useEffect(() => {
    if (user) {
      fetchSavedTasks();
    }
  }, [user, fetchSavedTasks]);

  useEffect(() => {
    const loadTomorrowTasks = async () => {
      if (!user) return;
      const tasks = await taskStore.getTomorrowTasks();
      if (tasks) {
        setTomorrowTasks(tasks);
      }
    };

    if (user) {
      loadTomorrowTasks();
    }
  }, [user, taskStore]);

  // Only show completion dialog when all tasks are completed and it hasn't been shown yet
  useEffect(() => {
    if (
      tasks.length > 0 && 
      tasks.every(task => task.completed) && 
      !hasShownCompletionDialog
    ) {
      setShowCompletionDialog(true);
      setHasShownCompletionDialog(true);
    }
  }, [tasks, hasShownCompletionDialog]);

  const handleAddTomorrowTask = async (text: string, duration: number) => {
    if (!user) return;

    const newTask: TomorrowTask = {
      id: Date.now(),
      text,
      plannedTime: duration
    };

    const updatedTasks = [...tomorrowTasks, newTask];
    setTomorrowTasks(updatedTasks);
    await taskStore.saveTomorrowTasks(updatedTasks);
  };

  const handleRemoveTomorrowTask = async (id: number) => {
    if (!user) return;

    const updatedTasks = tomorrowTasks.filter(task => task.id !== id);
    setTomorrowTasks(updatedTasks);
    await taskStore.saveTomorrowTasks(updatedTasks);
  };

  const handleMoveToToday = async (task: TomorrowTask) => {
    addTask(task.text, task.plannedTime);
    await handleRemoveTomorrowTask(task.id);
  };

  const handleRegister = () => {
    setIsRegisterMode(true);
    setShowAuthDialog(true);
  };

  const handlePlanTomorrow = () => {
    setShowTomorrowDialog(true);
  };

  // Check if cookie consent is needed
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  
  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowCookieBanner(true);
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <header className="flex justify-end mb-4">
          <AuthDialog isOpen={showAuthDialog} onOpenChange={setShowAuthDialog} defaultMode={isRegisterMode} />
        </header>

        <div className="flex flex-col items-center mt-8 mb-12">
          <Logo />
          <h1 className="text-4xl font-bold mb-2 text-gray-800">
            Timebox the Day!
          </h1>
          <p className="text-gray-600 text-center">
            Break your day into focused time blocks
          </p>
        </div>

        <section className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <TaskInput onAddTask={addTask} />

          {user && (
            <div className="flex flex-col gap-2 mb-8">
              <SavedTasksDialog onAddSavedTask={addTask} />
              <TomorrowTaskDialog 
                isOpen={showTomorrowDialog}
                onOpenChange={setShowTomorrowDialog}
                tomorrowTasks={tomorrowTasks}
                onAddTask={handleAddTomorrowTask}
                onRemoveTask={handleRemoveTomorrowTask}
                formatTime={formatTime}
                onMoveToToday={handleMoveToToday}
              />
            </div>
          )}

          <TaskList
            tasks={tasks}
            onToggleComplete={toggleTaskCompletion}
            onDelete={deleteTask}
            onStartTimer={startTimer}
            onPauseTimer={pauseTimer}
            onResetTimer={resetTimer}
            formatTime={formatTime}
            toggleSubTask={toggleSubTask}
            deleteSubTask={deleteSubTask}
            addSubTask={addSubTask}
          />
        </section>

        <div className="text-center mb-2 mt-4">
          <p 
            className="text-gray-500 text-sm hover:text-gray-700 hover:scale-105 transition-all duration-200 cursor-pointer select-none"
            onClick={() => setShowFeedbackDialog(true)}
          >
            ✍️ Improve this App
          </p>
        </div>

        <Footer />

        <div className="mt-4 flex justify-center gap-2">
          <Legal type="privacy" />
          <Legal type="terms" />
        </div>
      </div>

      <CompletionDialog
        isOpen={showCompletionDialog}
        onClose={() => setShowCompletionDialog(false)}
        onPlanTomorrow={handlePlanTomorrow}
        onRegister={handleRegister}
      />

      <FeedbackDialog
        isOpen={showFeedbackDialog}
        onOpenChange={setShowFeedbackDialog}
      />

      {showCookieBanner && <CookieConsentBanner />}
    </main>
  );
}