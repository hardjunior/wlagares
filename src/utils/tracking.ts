import { SiteConfig } from '../types/site';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (!content) return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applySeoAndTracking(config: SiteConfig): void {
  const { seo, brand, contact, social } = config;
  const siteUrl = (seo.siteUrl || 'https://wlagares.pt').replace(/\/$/, '');

  document.title = seo.metaTitle || brand.name;
  upsertMeta('name', 'description', seo.metaDescription);
  upsertMeta('name', 'keywords', seo.metaKeywords);
  upsertMeta('name', 'robots', seo.robotsIndex ? 'index, follow' : 'noindex, nofollow');

  if (seo.googleSiteVerification) {
    upsertMeta('name', 'google-site-verification', seo.googleSiteVerification);
  }

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:url', siteUrl);
  upsertMeta('property', 'og:title', seo.ogTitle || seo.metaTitle);
  upsertMeta('property', 'og:description', seo.ogDescription || seo.metaDescription);
  const ogImg = seo.ogImage?.startsWith('http')
    ? seo.ogImage
    : `${siteUrl}${seo.ogImage || brand.heroImage}`;
  upsertMeta('property', 'og:image', ogImg);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.ogTitle || seo.metaTitle);
  upsertMeta('name', 'twitter:description', seo.ogDescription || seo.metaDescription);
  upsertMeta('name', 'twitter:image', ogImg);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = `${siteUrl}/`;

  // JSON-LD LocalBusiness schema
  const schemaId = 'wl-lagares-jsonld';
  let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = schemaId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  const sameAs = [
    social.facebookUrl,
    social.instagramUrl,
    social.linkedinUrl,
    social.tiktokUrl,
    social.googleBusinessUrl,
  ].filter(Boolean);

  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': seo.businessTypeSchema || 'LocalBusiness',
    name: brand.legalName || brand.name,
    url: siteUrl,
    logo: `${siteUrl}${brand.logoUrl}`,
    image: ogImg,
    description: seo.metaDescription,
    telephone: contact.phonePrimary,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Carregado',
      addressRegion: 'Lisboa',
      addressCountry: 'PT',
      streetAddress: contact.addressFull,
    },
    areaServed: seo.serviceAreaSchema || contact.coverageAreas.join(', '),
    openingHours: 'Mo-Fr 08:00-22:00, Sa 08:00-18:00',
    sameAs,
  });

  // Meta / Facebook Pixel
  const pixelId = seo.facebookPixelId.trim();
  if (seo.facebookPixelEnabled && /^\d{8,20}$/.test(pixelId)) {
    const marker = `wl-fb-pixel-${pixelId}`;
    if (!document.getElementById(marker)) {
      const fbScript = document.createElement('script');
      fbScript.id = marker;
      fbScript.textContent = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${pixelId}');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(fbScript);
    }
  }

  // Google Analytics 4
  const gaId = seo.googleAnalyticsId.trim();
  if (/^G-[A-Z0-9]+$/i.test(gaId) && !document.getElementById(`wl-ga4-${gaId}`)) {
    const s1 = document.createElement('script');
    s1.id = `wl-ga4-${gaId}`;
    s1.async = true;
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(s1);

    const s2 = document.createElement('script');
    s2.textContent = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${gaId}');
    `;
    document.head.appendChild(s2);
  }

  // Google Tag Manager
  const gtmId = seo.googleTagManagerId.trim();
  if (/^GTM-[A-Z0-9]+$/i.test(gtmId) && !document.getElementById(`wl-gtm-${gtmId}`)) {
    const gtmScript = document.createElement('script');
    gtmScript.id = `wl-gtm-${gtmId}`;
    gtmScript.textContent = `
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
      'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','${gtmId}');
    `;
    document.head.appendChild(gtmScript);
  }
}

export function trackConversionEvent(eventName: 'Lead' | 'Contact', label: string): void {
  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', eventName, { content_name: label });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName.toLowerCase(), { event_category: 'engagement', event_label: label });
    }
  } catch {
    // ignore tracking errors
  }
}
