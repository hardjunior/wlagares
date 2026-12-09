import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import ServicesPage from './pages/ServicesPage';
import { SiteConfig } from './types/site';

export function renderPage(page: 'home' | 'services', config: SiteConfig): string {
  if (page === 'services') {
    return renderToString(
      <StrictMode>
        <ServicesPage initialConfig={config} />
      </StrictMode>,
    );
  }
  return renderToString(
    <StrictMode>
      <App initialConfig={config} />
    </StrictMode>,
  );
}
