import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

/*
  Shared by both menus (the navbar and the home page's star tabs).
  Replaces the [data-logout] click handler in auth.js: signs out, then goes Home.
  Returns logout() and any error message to display.
*/
export function useLogout() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function logout() {
    setError('');
    return signOut(auth)
      .then(() => navigate('/'))
      .catch((err) => setError(err.message));
  }

  return { logout, error };
}
