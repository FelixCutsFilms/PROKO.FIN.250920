import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from '@/store/authStore';
import { useToast } from "@/components/ui/use-toast";
import { useLocation, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

interface AuthDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  defaultMode?: boolean; // true for register, false for login
}

export function AuthDialog({ isOpen, onOpenChange, defaultMode = false }: AuthDialogProps) {
  const [isRegister, setIsRegister] = useState(defaultMode);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { signIn, signUp, resetPassword, user } = useAuthStore();
  const { toast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsRegister(defaultMode);
  }, [defaultMode]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('passwordReset') === 'success') {
      onOpenChange(true);
      setIsRegister(false);
      setIsForgotPassword(false);
      toast({
        title: "Password Reset Successful",
        description: "You can now sign in with your new password.",
        duration: 5000,
      });
      navigate('/', { replace: true });
    }
  }, [location, toast, navigate, onOpenChange]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Trim whitespace from email and password
      const trimmedEmail = email.trim();
      const trimmedPassword = password.trim();

      // Basic validation
      if (!trimmedEmail || !trimmedPassword) {
        throw new Error('Please enter both email and password');
      }

      if (!trimmedEmail.includes('@')) {
        throw new Error('Please enter a valid email address');
      }

      if (trimmedPassword.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      if (isForgotPassword) {
        await resetPassword(trimmedEmail);
        
        toast({
          title: "Check your email",
          description: "We've sent you a password reset link. Click the link to set a new password.",
          duration: 8000,
        });

        setIsForgotPassword(false);
        onOpenChange(false);
      } else if (isRegister) {
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match');
        }
        await signUp(trimmedEmail, trimmedPassword);
        setConfirmationSent(true);
        toast({
          title: "Registration successful",
          description: "Please check your email to verify your account. You'll need to click the verification link before you can sign in.",
          duration: 8000,
        });
      } else {
        await signIn(trimmedEmail, trimmedPassword);
        onOpenChange(false);
        toast({
          title: "Welcome back!",
          description: "You've successfully signed in.",
          duration: 3000,
        });
      }
    } catch (err: any) {
      let errorMessage = err.message;
      
      // Handle specific error cases
      if (errorMessage.includes('invalid_credentials')) {
        errorMessage = 'Invalid email or password. Please try again.';
      } else if (errorMessage.includes('Email not confirmed')) {
        errorMessage = 'Please verify your email address before signing in.';
      } else if (errorMessage.includes('Authentication service is temporarily unavailable')) {
        errorMessage = 'The authentication service is currently unavailable. Please try again in a few moments.';
      } else if (errorMessage.includes('Network connection error')) {
        errorMessage = 'Unable to connect to the authentication service. Please check your internet connection.';
      } else if (!errorMessage || errorMessage === '{}' || errorMessage === '[object Object]') {
        errorMessage = 'An unexpected error occurred. Please try again or check your internet connection.';
      }

      setError(errorMessage);
      toast({
        title: "Authentication Error",
        description: errorMessage,
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setConfirmationSent(false);
    setIsForgotPassword(false);
    setIsLoading(false);
  };

  if (user) {
    return (
      <Button variant="outline" size="sm" onClick={() => useAuthStore.getState().signOut()}>
        Sign Out
      </Button>
    );
  }

  return (
    <div className="flex gap-2">
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          onOpenChange(open);
          if (!open) resetForm();
        }}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              {isForgotPassword ? 'Reset Password' : (isRegister ? 'Register' : 'Sign In')}
            </DialogTitle>
            <DialogDescription>
              {isForgotPassword
                ? 'Enter your email to receive a password reset link'
                : (isRegister
                  ? 'Create an account to save your tasks'
                  : 'Sign in to save your tasks and preferences')}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="bg-white"
              />
              {!isForgotPassword && (
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="bg-white"
                  minLength={6}
                />
              )}
              {isRegister && (
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="bg-white"
                  minLength={6}
                />
              )}
            </div>

            {error && (
              <div className="text-sm text-red-500">
                {error}
              </div>
            )}

            <div className="flex flex-col space-y-2">
              {!confirmationSent && (
                <>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isForgotPassword ? 'Send Reset Link' : (isRegister ? 'Register' : 'Sign In')}
                  </Button>

                  {!isRegister && !isForgotPassword && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setIsForgotPassword(true)}
                      disabled={isLoading}
                    >
                      Forgot password?
                    </Button>
                  )}

                  {isForgotPassword && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setIsForgotPassword(false)}
                      disabled={isLoading}
                    >
                      Back to Sign In
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setIsRegister(!isRegister)}
                    disabled={isLoading}
                  >
                    {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register"}
                  </Button>
                </>
              )}

              {confirmationSent && (
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-green-600 font-medium">Registration successful!</p>
                  <p className="text-sm text-green-500 mt-2">
                    Please check your email to verify your registration.
                    You'll need to click the verification link before you can sign in.
                  </p>
                </div>
              )}
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {!isOpen && (
        <>
          <Button
            variant="default"
            size="sm"
            onClick={() => {
              setIsRegister(false);
              onOpenChange(true);
            }}
          >
            Sign In
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setIsRegister(true);
              onOpenChange(true);
            }}
          >
            Register
          </Button>
        </>
      )}
    </div>
  );
}