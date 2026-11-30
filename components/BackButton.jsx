import { Link } from 'react-router-dom';

// Replaces the old buildBackButton() function in my old project. //
export default function BackButton({ to, label }) {
  return (
    <Link to={to} className="back-button">
      <span aria-hidden="true">&larr;</span> {label}
    </Link>
  );
}
