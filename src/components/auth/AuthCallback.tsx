import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useToast } from "@/components/ui/use-toast";
import { useAuthStore } from '@/store/authStore';
import { supabase } from '@/lib/supabase';

export function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { initialize } = useAuthStore();

  useEffect(() => {
    const mode = searchParams.get('mode');
    
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        // Re-initialize auth store to update user state
        await initialize();
        
        if (mode === 'verifyEmail') {
          toast({
            title: "Email Verified!",
            description: "Your email has been verified. You can now sign in.",
            duration: 5000,
          });
        } else {
          toast({
            title: "Welcome!",
            description: "You've successfully signed in.",
            duration: 3000,
          });
        }
        
        navigate('/?auth=success', { replace: true });
      } else {
        toast({
          title: "Authentication Error",
          description: "Failed to complete authentication. Please try again.",
          variant: "destructive",
          duration: 5000,
        });
        navigate('/?auth=error', { replace: true });
      }
    });
  }, [navigate, toast, initialize, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
        <h2 className="text-2xl font-semibold">Verifying your account...</h2>
        <p className="text-muted-foreground">Please wait while we complete the process.</p>
      </div>
    </div>
  );
}