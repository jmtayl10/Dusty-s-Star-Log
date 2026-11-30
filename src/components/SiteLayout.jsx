import { Outlet, useLocation } from 'react-router-dom';
import NavBar from './NavBar';
import Footer from './Footer';

// Going with the scope, this helps identify the exact page and what exact layout to use.//
const PAGE_CLASSES = {
  '/login': 'login-page',
  '/more-info': 'more-info-page',
  '/contact': 'contact-page',
  '/change-password': 'password-page',
};

/*
  Every page except for Home and Star Log utilize the same layout. All of those
  pages return the same general layoutr below. 
*/
export default function SiteLayout() {
  const { pathname } = useLocation();
  const pageClass = PAGE_CLASSES[pathname] ?? 'more-info-page';

  return (
    <div className={pageClass}>
      <NavBar />
      <main id="mainID">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
