import { createClient } from "@supabase/supabase-js";

// Safely get environment variables with fallbacks for development
const getEnvVar = (key: string): string => {
  const value = import.meta.env[key];
  if (!value && import.meta.env.DEV) {
    const fallbacks: Record<string, string> = {
      VITE_SUPABASE_URL: 'https://pqwnerydylzmtrtfckhd.supabase.co',
      VITE_SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBxd25lcnlkeWx6bXRydGZja2hkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzE3NzE3MDUsImV4cCI6MjA0NzM0NzcwNX0.Is8qE3kQrP2Qdvet6JIdav9AyKMst8t89Js86Vlocn4'
    };
    return fallbacks[key] || '';
  }
  return value || '';
};

const supabaseUrl = getEnvVar('VITE_SUPABASE_URL');
const supabaseKey = getEnvVar('VITE_SUPABASE_ANON_KEY');

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables. Please check your .env file.");
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    storageKey: 'supabase.auth.token',
    storage: window.localStorage
  },
});

// Auth-State Listener
supabase.auth.onAuthStateChange((event, session) => {
  try {
    if (event === 'SIGNED_IN') {
      console.log('User signed in:', session?.user?.email);
    } else if (event === 'SIGNED_OUT') {
      console.log('User signed out');
    } else if (event === 'PASSWORD_RECOVERY') {
      console.log('Password recovery event detected');
    }
  } catch (error) {
    console.error('Auth state change error:', error);
  }
});