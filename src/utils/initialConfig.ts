import { defaultSiteConfig } from '../data/defaultSiteConfig';
import { SiteConfig } from '../types/site';
import { mergeWithDefaults } from './siteStore';

export function getInitialClientConfig(): SiteConfig {
  if (typeof document === 'undefined') return defaultSiteConfig;
  try {
    const el = document.getElementById('wl-initial-config');
    if (el && el.textContent) {
      return mergeWithDefaults(JSON.parse(el.textContent) as Partial<SiteConfig>);
    }
  } catch {
    // fallback to default
  }
  return defaultSiteConfig;
}
