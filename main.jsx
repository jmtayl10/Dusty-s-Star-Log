import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import App from './App';

/*
  Imported all css here, this is where the scope comes in handy as each css is assigned to its 
  designated page. 
*/
import './styles/auth.css';
import './styles/mainPageStyles.css';
import './styles/homeStyles.css';
import './styles/starLogPageStyles.css';
import './styles/dataPageStyles.css';
import './styles/moreInfoPageStyles.css';
import './styles/contactPageStyles.css';
import './styles/loginsignup.css';
import './styles/react-additions.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </HashRouter>
  </StrictMode>
);
