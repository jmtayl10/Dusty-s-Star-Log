import { NavLink } from 'react-router-dom';

/*
  NavItems, onNavigate allows users to travel page to page. Meanwhile, onClick
  is used for the Log Out button since it is an action.
*/
export default function NavItem({ to, label, onNavigate, onClick, end = false }) {
  return (
    <li>
      {to ? (
        <NavLink to={to} end={end} className="nav-item" onClick={onNavigate}>
          {label}
        </NavLink>
      ) : (
        <button type="button" className="nav-item" onClick={onClick}>
          {label}
        </button>
      )}
    </li>
  );
}
