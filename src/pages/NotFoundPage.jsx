import { Link } from 'react-router-dom';

// LLM suggested a Not Found Page, so it created something on theme and cute. //
export default function NotFoundPage() {
  return (
    <div className="center-text">
      <h1 className="page-heading light">Lost in space</h1>
      <p className="page-instructions">Dusty couldn&apos;t find that page.</p>
      <Link to="/" className="page-instructions">
        &larr; Back to Home
      </Link>
    </div>
  );
}
