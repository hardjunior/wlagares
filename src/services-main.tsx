import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/index.css';
import ServicesPage from './pages/ServicesPage';

const rootEl = document.getElementById('root')!;
if (rootEl.hasChildNodes()) {
  hydrateRoot(
    rootEl,
    <StrictMode>
      <ServicesPage />
    </StrictMode>,
  );
} else {
  createRoot(rootEl).render(
    <StrictMode>
      <ServicesPage />
    </StrictMode>,
  );
}
