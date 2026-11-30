import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

/*
If a user isn't signed in, this sends them straight to login. 
However, if they do log in, it remembers the page they were trying to access
and sends them right back afterwards.
*/
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner label="Checking your login…" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}
