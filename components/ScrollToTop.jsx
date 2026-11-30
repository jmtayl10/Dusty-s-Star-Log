import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* Jumps back to the top of the page whenever the route changes, 
 so choosing a star doesn't leave you scrolled halfway down the next view.*/
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
