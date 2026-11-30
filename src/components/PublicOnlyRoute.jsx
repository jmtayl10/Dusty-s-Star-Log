import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

/*
On the log in page, this means if someone gets logged in, it will either send them to the
page they originally clicked on or the home page.
*/
export default function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner label="Checking your login…" />;
  if (user) return <Navigate to={location.state?.from?.pathname || '/'} replace />;
  return children;
}
