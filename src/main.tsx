import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/global.css';

type NetworkInformation = { saveData?: boolean };
const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;

if (connection?.saveData) {
  document.documentElement.dataset.saveData = 'true';
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
