import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

export function useAuth() {
  const { user, loading, initialize } = useAuthStore();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const initAuth = async () => {
      try {
        await initialize();
      } catch (error: any) {
        console.error('Auth initialization error:', error);
        toast({
          title: 'Authentication Error',
          description: 'Failed to initialize authentication. Please try again.',
          variant: 'destructive',
        });
      }
    };

    initAuth();
  }, [initialize, toast]);

  return {
    user,
    loading,
    navigate,
    toast
  };
}