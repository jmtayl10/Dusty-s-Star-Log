import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import PublicOnlyRoute from './components/PublicOnlyRoute';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import MoreInfoPage from './pages/MoreInfoPage';
import StarLogLayout from './pages/StarLogLayout';
import StarLogPage from './pages/StarLogPage';
import StagePage from './pages/StagePage';
import StarDetailPage from './pages/StarDetailPage';
import ContactPage from './pages/ContactPage';
import ChangePasswordPage from './pages/ChangePasswordPage';
import NotFoundPage from './pages/NotFoundPage';

/*
  Home has its own hero, star tabs, and footer. StarLogLayout adds its own
  navbar and footer. Every other page sits inside SiteLayout, which adds them.

  Routing from the activity, but a bit more in depth after some reseraching. Every page, (except for 
  login, more-info, and landing page) is a protected route so non logged-in users can't access.
  For the step-pages, I have star-log as the main page that shows the first four choices. Then you use StageID, to identify which 
  main choice was selected, so the page can show those options. The StarID tag shows the star that was selected from those options.
  When using an LLM, it suggested adding a Not Found Page. 
*/
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/star-log"
          element={
            <ProtectedRoute>
              <StarLogLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<StarLogPage />} />
          <Route path=":stageId" element={<StagePage />} />
          <Route path=":stageId/:starId" element={<StarDetailPage />} />
        </Route>

        <Route element={<SiteLayout />}>
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route path="/more-info" element={<MoreInfoPage />} />
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <ContactPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/change-password"
            element={
              <ProtectedRoute>
                <ChangePasswordPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
