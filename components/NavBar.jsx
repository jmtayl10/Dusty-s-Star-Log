import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLogout } from '../hooks/useLogout';
import NavItem from './NavItem';
import StatusMessage from './StatusMessage';

//The navbar used on every page except Home.//
export default function NavBar() {
  const { user } = useAuth();
  const { logout, error } = useLogout();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  function handleLogout() {
    closeMenu();
    logout();
  }

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">DUSTY&apos;S STAR LOG</div>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">&#9776;</span> Menu
          </button>
          <ul className={menuOpen ? 'nav-links open' : 'nav-links'} id="nav">
            {!user && <NavItem to="/login" label="User Login" onNavigate={closeMenu} />}
            <NavItem to="/" label="Main Page" onNavigate={closeMenu} end />
            <NavItem to="/star-log" label="Star Log" onNavigate={closeMenu} />
            <NavItem to="/more-info" label="More Info" onNavigate={closeMenu} />
            <NavItem to="/contact" label="Contact Dusty" onNavigate={closeMenu} />
            {user && <NavItem to="/change-password" label="Change Password" onNavigate={closeMenu} />}
            {user && <NavItem label="Log Out" onClick={handleLogout} />}
          </ul>
        </div>
      </nav>
      <StatusMessage type="error" text={error} />
    </>
  );
}
