// Turns common Firebase error codes into plain-language messages.
// Anything not listed falls back to Firebase's own error message.
const FRIENDLY_MESSAGES = {
  'auth/invalid-credential': "That email and password don't match an account.",
  'auth/wrong-password': 'That password is incorrect.',
  'auth/user-not-found': 'No account uses that email yet. Try signing up.',
  'auth/email-already-in-use': 'An account with that email already exists. Try logging in.',
  'auth/invalid-email': "That doesn't look like a valid email address.",
  'auth/weak-password': 'Passwords need at least 6 characters.',
  'auth/missing-password': 'Please enter a password.',
  'auth/too-many-requests': 'Too many attempts. Please wait a minute and try again.',
  'auth/requires-recent-login': 'For security, please log out and back in, then try again.',
  'auth/network-request-failed': 'Network error. Check your connection and try again.',
  'permission-denied': "You don't have permission to do that. Are you still logged in?",
  unavailable: 'The database is unreachable right now. Please try again shortly.',
};

export function friendlyError(error) {
  return FRIENDLY_MESSAGES[error.code] || error.message;
}
