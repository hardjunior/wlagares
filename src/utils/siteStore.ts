import { defaultSiteConfig } from '../data/defaultSiteConfig';
import { SiteConfig } from '../types/site';

export const LOCAL_CONFIG_KEY = 'wl_lagares_site_config_v1';
export const GITHUB_SETTINGS_KEY = 'wl_lagares_github_publish_v1';
export const ADMIN_SESSION_KEY = 'wl_lagares_admin_session_v1';

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function mergeWithDefaults(partial: Partial<SiteConfig>): SiteConfig {
  return {
    ...defaultSiteConfig,
    ...partial,
    brand: { ...defaultSiteConfig.brand, ...(partial.brand ?? {}) },
    contact: { ...defaultSiteConfig.contact, ...(partial.contact ?? {}) },
    about: {
      ...defaultSiteConfig.about,
      ...(partial.about ?? {}),
      paragraphs: partial.about?.paragraphs ?? defaultSiteConfig.about.paragraphs,
      values: partial.about?.values ?? defaultSiteConfig.about.values,
    },
    metrics: partial.metrics ?? defaultSiteConfig.metrics,
    services: partial.services ?? defaultSiteConfig.services,
    process: partial.process ?? defaultSiteConfig.process,
    gallery: partial.gallery ?? defaultSiteConfig.gallery,
    testimonials: partial.testimonials ?? defaultSiteConfig.testimonials,
    social: { ...defaultSiteConfig.social, ...(partial.social ?? {}) },
    seo: { ...defaultSiteConfig.seo, ...(partial.seo ?? {}) },
    security: { ...defaultSiteConfig.security, ...(partial.security ?? {}) },
  };
}

export function readLocalOverride(): SiteConfig | null {
  try {
    const raw = localStorage.getItem(LOCAL_CONFIG_KEY);
    if (!raw) return null;
    return mergeWithDefaults(JSON.parse(raw) as Partial<SiteConfig>);
  } catch {
    return null;
  }
}

export function saveLocalOverride(config: SiteConfig): SiteConfig {
  const next: SiteConfig = {
    ...config,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(next));
  return next;
}

export function clearLocalOverride(): void {
  localStorage.removeItem(LOCAL_CONFIG_KEY);
}

export async function loadPublishedSiteConfig(): Promise<{
  config: SiteConfig;
  source: 'remote' | 'local-draft' | 'default';
}> {
  let remoteConfig: SiteConfig | null = null;
  try {
    const res = await fetch(`/data/site-config.json?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const json = (await res.json()) as Partial<SiteConfig>;
      remoteConfig = mergeWithDefaults(json);
    }
  } catch {
    // fallback below
  }

  const localDraft = readLocalOverride();
  if (localDraft) {
    if (
      !remoteConfig ||
      new Date(localDraft.updatedAt).getTime() >= new Date(remoteConfig.updatedAt).getTime()
    ) {
      return { config: localDraft, source: 'local-draft' };
    }
  }

  if (remoteConfig) {
    return { config: remoteConfig, source: 'remote' };
  }

  return { config: defaultSiteConfig, source: 'default' };
}
