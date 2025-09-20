export const authErrorMessages: Record<string, string> = {
  'auth/popup-blocked': 'Please allow popups for this site to sign in with Google.',
  'auth/popup-closed-by-user': 'Sign in was cancelled. Please try again.',
  'auth/unauthorized-domain': 'This domain is not authorized for authentication.',
  'auth/operation-not-allowed': 'This authentication method is not enabled.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/wrong-password': 'Incorrect password.',
  'auth/email-already-in-use': 'An account already exists with this email.',
  'auth/weak-password': 'Password should be at least 6 characters.',
  'auth/expired-action-code': 'This verification link has expired. Please request a new one.',
  'auth/invalid-action-code': 'This verification link is invalid or has already been used.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/unverified-email': 'Please verify your email address before signing in.',
};

export function getAuthErrorMessage(error: any): string {
  if (error?.code && authErrorMessages[error.code]) {
    return authErrorMessages[error.code];
  }
  return error?.message || 'An unexpected error occurred. Please try again.';
}