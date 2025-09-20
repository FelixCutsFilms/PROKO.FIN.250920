import { supabase } from './supabase';
import type { AuthError } from '@supabase/supabase-js';

/**
 * Sign up with E-Mail/Password
 */
export async function signUpWithEmail(email: string, password: string) {
  try {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) throw error;
    console.log('Sign-up successful');
  } catch (error) {
    console.error('Sign-Up Error:', error);
    throw error;
  }
}

/**
 * Sign in with E-Mail/Password
 */
export async function signInWithEmail(email: string, password: string) {
  try {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    console.log('Sign-in successful');
  } catch (error) {
    console.error('Sign-In Error:', error);
    throw error;
  }
}

/**
 * Forgot Password / Reset Password Email
 */
export async function resetPassword(email: string) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
    console.log('Password reset email sent');
  } catch (error) {
    console.error('Reset Password Error:', error);
    throw error;
  }
}

/**
 * Confirm new password (if user clicks recovery link)
 */
export async function confirmPasswordReset(newPassword: string) {
  try {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
    console.log('Password updated successfully');
  } catch (error) {
    console.error('Confirm Password Reset Error:', error);
    throw error;
  }
}

/**
 * Sign out
 */
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    console.log('Sign-out successful');
  } catch (error) {
    console.error('Sign-Out Error:', error);
    throw error;
  }
}

export { supabase };