import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve } from 'path';

const root = process.cwd();
const configPath = resolve(root, 'public/data/site-config.json');
const distIndexPath = resolve(root, 'dist/index.html');
const distRobotsPath = resolve(root, 'dist/robots.txt');
const distSitemapPath = resolve(root, 'dist/sitemap.xml');

if (!existsSync(configPath) || !existsSync(distIndexPath)) {
  console.warn('[postbuild-seo] Missing site-config.json or dist/index.html, skipping.');
  process.exit(0);
}

const config = JSON.parse(readFileSync(configPath, 'utf-8'));
const seo = config.seo || {};
const brand = config.brand || {};
const contact = config.contact || {};
const social = config.social || {};

const siteUrl = (seo.siteUrl || 'https://wlagares.pt').replace(/\/$/, '');
const esc = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const ogImage = seo.ogImage?.startsWith('http')
  ? seo.ogImage
  : `${siteUrl}${seo.ogImage || brand.heroImage || '/images/ops/contentor-cheio-estiva.jpg'}`;

const sameAs = [
  social.facebookUrl,
  social.instagramUrl,
  social.linkedinUrl,
  social.tiktokUrl,
  social.googleBusinessUrl,
].filter(Boolean);

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': seo.businessTypeSchema || 'LocalBusiness',
  name: brand.legalName || brand.name || 'WL Lagares',
  url: siteUrl,
  logo: `${siteUrl}${brand.logoUrl || '/images/logo-wl.png'}`,
  image: ogImage,
  description: seo.metaDescription || '',
  telephone: contact.phonePrimary || '',
  email: contact.email || '',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Carregado',
    addressRegion: 'Lisboa',
    addressCountry: 'PT',
    streetAddress: contact.addressFull || 'Carregado, Distrito de Lisboa, Portugal',
  },
  areaServed: seo.serviceAreaSchema || 'Carregado, Lisboa, Portugal',
  openingHours: 'Mo-Fr 08:00-22:00, Sa 08:00-18:00',
  sameAs,
};

const seoTags = [
  `<link rel="canonical" href="${esc(siteUrl)}/" />`,
  `<meta name="keywords" content="${esc(seo.metaKeywords || '')}" />`,
  `<meta name="robots" content="${seo.robotsIndex !== false ? 'index, follow' : 'noindex, nofollow'}" />`,
  seo.googleSiteVerification
    ? `<meta name="google-site-verification" content="${esc(seo.googleSiteVerification)}" />`
    : '',
  `<meta property="og:type" content="website" />`,
  `<meta property="og:locale" content="pt_PT" />`,
  `<meta property="og:url" content="${esc(siteUrl)}/" />`,
  `<meta property="og:title" content="${esc(seo.ogTitle || seo.metaTitle || brand.name)}" />`,
  `<meta property="og:description" content="${esc(seo.ogDescription || seo.metaDescription || '')}" />`,
  `<meta property="og:image" content="${esc(ogImage)}" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
  `<meta name="twitter:title" content="${esc(seo.ogTitle || seo.metaTitle || brand.name)}" />`,
  `<meta name="twitter:description" content="${esc(seo.ogDescription || seo.metaDescription || '')}" />`,
  `<meta name="twitter:image" content="${esc(ogImage)}" />`,
  `<script id="wl-lagares-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
]
  .filter(Boolean)
  .join('\n    ');

let html = readFileSync(distIndexPath, 'utf-8');
html = html.replace(/<title>.*?<\/title>/, `<title>${esc(seo.metaTitle || brand.name)}</title>`);
html = html.replace(
  /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
  `<meta name="description" content="${esc(seo.metaDescription || '')}" />`,
);
html = html.replace('<!-- WL_SEO_PLACEHOLDER -->', seoTags);
writeFileSync(distIndexPath, html, 'utf-8');

const robotsTxt = [
  'User-agent: *',
  seo.robotsIndex !== false ? 'Allow: /' : 'Disallow: /',
  'Disallow: /dash-admin/',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n');
writeFileSync(distRobotsPath, robotsTxt, 'utf-8');

const today = new Date().toISOString().split('T')[0];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${esc(siteUrl)}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
writeFileSync(distSitemapPath, sitemapXml, 'utf-8');

console.log('[postbuild-seo] Injected static SEO, JSON-LD, robots.txt, and sitemap.xml for', siteUrl);
