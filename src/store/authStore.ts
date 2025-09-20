import { create } from 'zustand';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthState {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  initialize: async () => {
    try {
      console.log('Initializing authentication state...');
      // Get the current session
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;

      set({ user: session?.user || null, loading: false });

      // Listen for auth state changes
      supabase.auth.onAuthStateChange((_event, session) => {
        console.log('Auth state changed:', session);
        set({ user: session?.user || null, loading: false });
      });

      console.log('Auth state initialized successfully.');
    } catch (error) {
      console.error('Auth initialization error:', error);
      set({ loading: false });
      throw error;
    }
  },

  signInWithGoogle: async () => {
    try {
      console.log('Signing in with Google...');
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      });
      if (error) throw error;
      console.log('Signed in with Google successfully.');
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      throw error;
    }
  },

  signIn: async (email: string, password: string) => {
    try {
      console.log('Signing in with email and password...');
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      console.log('Signed in successfully.');
    } catch (error) {
      console.error('Email Sign-In Error:', error);
      // Handle specific Supabase service errors
      if (error instanceof Error) {
        if (error.message.includes('503') || error.message.includes('upstream connect error')) {
          throw new Error('Authentication service is temporarily unavailable. Please try again in a few moments.');
        }
        if (error.message.includes('network') || error.message.includes('fetch')) {
          throw new Error('Network connection error. Please check your internet connection and try again.');
        }
      }
      throw error;
    }
  },

  signUp: async (email: string, password: string) => {
    try {
      console.log('Signing up a new user...');
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      });
      if (error) throw error;
      console.log('Signed up successfully.');
    } catch (error) {
      console.error('Email Sign-Up Error:', error);
      // Handle specific Supabase service errors
      if (error instanceof Error) {
        if (error.message.includes('503') || error.message.includes('upstream connect error')) {
          throw new Error('Authentication service is temporarily unavailable. Please try again in a few moments.');
        }
        if (error.message.includes('network') || error.message.includes('fetch')) {
          throw new Error('Network connection error. Please check your internet connection and try again.');
        }
      }
      throw error;
    }
  },

  resetPassword: async (email: string) => {
    try {
      console.log('Requesting password reset...');
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      });
      if (error) throw error;
      console.log('Password reset request sent successfully.');
    } catch (error) {
      console.error('Password Reset Error:', error);
      // Handle specific Supabase service errors
      if (error instanceof Error) {
        if (error.message.includes('503') || error.message.includes('upstream connect error')) {
          throw new Error('Authentication service is temporarily unavailable. Please try again in a few moments.');
        }
        if (error.message.includes('network') || error.message.includes('fetch')) {
          throw new Error('Network connection error. Please check your internet connection and try again.');
        }
      }
      throw error;
    }
  },

  signOut: async () => {
    try {
      console.log('Signing out...');
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null });
      console.log('Signed out successfully.');
    } catch (error) {
      console.error('Sign Out Error:', error);
      throw error;
    }
  },
}));