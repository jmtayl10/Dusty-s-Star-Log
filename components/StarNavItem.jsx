import { Link } from 'react-router-dom';
import StarIcon from './StarIcon';

/*One singular pull-out star tab on the home page. Renders a <button> for Log Out when there 
is a user signed in. */
export default function StarNavItem({ to, label, onClick }) {
  const content = (
    <>
      <StarIcon />
      <span className="tab-label">{label}</span>
    </>
  );

  return (
    <li>
      {to ? (
        <Link to={to} className="star-tab">
          {content}
        </Link>
      ) : (
        <button type="button" className="star-tab" onClick={onClick}>
          {content}
        </button>
      )}
    </li>
  );
}
