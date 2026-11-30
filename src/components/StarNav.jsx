import { useAuth } from '../context/AuthContext';
import { useLogout } from '../hooks/useLogout';
import StarNavItem from './StarNavItem';
import StatusMessage from './StatusMessage';

/*
  All of the pull-out star tabs. Only shows Log in when there is no 
  signed-in user. Shows Log out when there is one by checking useAuth.
*/
export default function StarNav() {
  const { user } = useAuth();
  const { logout, error } = useLogout();

  return (
    <nav className="star-nav" aria-label="Main menu">
      <ul>
        {!user && <StarNavItem to="/login" label="User Login" />}
        <StarNavItem to="/star-log" label="Star Log" />
        <StarNavItem to="/more-info" label="More Info" />
        <StarNavItem to="/contact" label="Contact Dusty" />
        {user && <StarNavItem to="/change-password" label="Change Password" />}
        {user && <StarNavItem label="Log Out" onClick={logout} />}
      </ul>
      <StatusMessage type="error" text={error} />
    </nav>
  );
}
