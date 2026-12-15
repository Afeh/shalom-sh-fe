import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/tokens.css';
import './styles/global.css';

type NetworkInformation = { saveData?: boolean };
const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;

if (connection?.saveData) {
  document.documentElement.dataset.saveData = 'true';
}

const container = document.getElementById('root');
if (container) {
  const app = (
    <StrictMode>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    </StrictMode>
  );

  if (container.firstElementChild) {
    hydrateRoot(container, app);
  } else {
    container.textContent = '';
    createRoot(container).render(app);
  }
}
