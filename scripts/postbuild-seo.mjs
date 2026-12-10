import { readFileSync, writeFileSync, existsSync, rmSync } from 'fs';
import { execSync } from 'child_process';
import { resolve } from 'path';
import { pathToFileURL } from 'url';

const root = process.cwd();
const configPath = resolve(root, 'public/data/site-config.json');
const distIndexPath = resolve(root, 'dist/index.html');
const distServicesPath = resolve(root, 'dist/servicos/index.html');
const distRobotsPath = resolve(root, 'dist/robots.txt');
const distSitemapPath = resolve(root, 'dist/sitemap.xml');
const ssrDir = resolve(root, 'dist-ssr');
const ssrEntryPath = resolve(ssrDir, 'entry-server.js');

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
  audience: {
    '@type': 'BusinessAudience',
    audienceType:
      'Empresas de logística, operadores de armazém, importadores, exportadores, transportadoras e distribuidores em Lisboa e Ribatejo',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços Logísticos e Operacionais WL Lagares',
    itemListElement: (config.services || []).map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.title,
        description: s.summary,
      },
    })),
  },
  sameAs,
};

let renderPage = null;
if (existsSync(ssrEntryPath)) {
  const mod = await import(pathToFileURL(ssrEntryPath).href);
  renderPage = mod.renderPage;
}

// Public-safe config embedded for exact React hydration (without admin passwordHash)
const publicConfig = {
  ...config,
  security: { username: '', passwordHash: '' },
};
const safeConfigJson = JSON.stringify(publicConfig).replace(/</g, '\\u003c');

function buildHeadTags(pageUrl, pageTitle, pageDesc) {
  return [
    `<link rel="canonical" href="${esc(pageUrl)}" />`,
    `<meta name="keywords" content="${esc(seo.metaKeywords || '')}" />`,
    `<meta name="robots" content="${seo.robotsIndex !== false ? 'index, follow' : 'noindex, nofollow'}" />`,
    seo.googleSiteVerification
      ? `<meta name="google-site-verification" content="${esc(seo.googleSiteVerification)}" />`
      : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_PT" />`,
    `<meta property="og:url" content="${esc(pageUrl)}" />`,
    `<meta property="og:title" content="${esc(pageTitle)}" />`,
    `<meta property="og:description" content="${esc(pageDesc)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(pageTitle)}" />`,
    `<meta name="twitter:description" content="${esc(pageDesc)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    `<script id="wl-lagares-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    `<script id="wl-initial-config" type="application/json">${safeConfigJson}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

// 1. Pre-render and inject SEO on / (dist/index.html)
{
  let html = readFileSync(distIndexPath, 'utf-8');
  const title = seo.metaTitle || brand.name || 'WL Lagares';
  const desc = seo.metaDescription || '';
  html = html.replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="description" content="${esc(desc)}" />`,
  );
  html = html.replace(
    '<!-- WL_SEO_PLACEHOLDER -->',
    buildHeadTags(`${siteUrl}/`, seo.ogTitle || title, seo.ogDescription || desc),
  );
  if (renderPage) {
    const renderedHtml = renderPage('home', publicConfig);
    html = html.replace('<div id="root"></div>', `<div id="root">${renderedHtml}</div>`);
  }
  writeFileSync(distIndexPath, html, 'utf-8');
}

// 2. Pre-render and inject SEO on /servicos/ (dist/servicos/index.html)
if (existsSync(distServicesPath)) {
  let html = readFileSync(distServicesPath, 'utf-8');
  const title = `Serviços e Modelos de Preço | ${brand.name || 'WL Lagares'} — Contentores e Paletização`;
  const desc =
    'Serviços operacionais B2B no Carregado, Lisboa: carregamento e descarga de contentores 20 e 40 pés, paletização à hora, recuperação de cargas tombadas e mota elétrica.';
  html = html.replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="description" content="${esc(desc)}" />`,
  );
  html = html.replace(
    '<!-- WL_SEO_PLACEHOLDER -->',
    buildHeadTags(`${siteUrl}/servicos/`, title, desc),
  );
  if (renderPage) {
    const renderedHtml = renderPage('services', publicConfig);
    html = html.replace('<div id="root"></div>', `<div id="root">${renderedHtml}</div>`);
  }
  writeFileSync(distServicesPath, html, 'utf-8');
}

// Clean temporary SSR build directory
if (existsSync(ssrDir)) {
  rmSync(ssrDir, { recursive: true, force: true });
}

// 3. robots.txt & W3C-compliant sitemap.xml (per seo-sitemap standard)
const robotsTxt = [
  'User-agent: *',
  seo.robotsIndex !== false ? 'Allow: /' : 'Disallow: /',
  'Disallow: /dash-admin/',
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n');
writeFileSync(distRobotsPath, robotsTxt, 'utf-8');

function getLatestIsoDate(paths, fallbackIso) {
  let latestMs = Date.parse(fallbackIso || '') || 0;
  for (const relPath of paths) {
    try {
      const out = execSync(`git log -1 --format="%cI" -- "${relPath}"`, {
        cwd: root,
        stdio: ['ignore', 'pipe', 'ignore'],
      })
        .toString()
        .trim();
      const ms = Date.parse(out);
      if (!Number.isNaN(ms) && ms > latestMs) latestMs = ms;
    } catch {
      // git history unavailable, keep fallback
    }
  }
  return new Date(latestMs || Date.now()).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function toAbsoluteHttpsUrl(pathOrUrl) {
  if (!pathOrUrl) return null;
  if (pathOrUrl.startsWith('data:')) return null;
  const full = pathOrUrl.startsWith('http')
    ? pathOrUrl
    : `${siteUrl}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
  return full.replace(/^http:\/\//i, 'https://');
}

const homeImages = Array.from(
  new Set(
    [
      brand.heroImage,
      ...(config.gallery || []).map((g) => g.image),
      ...(config.services || []).map((s) => s.image),
    ]
      .map(toAbsoluteHttpsUrl)
      .filter(Boolean),
  ),
).slice(0, 1000);

const servicesImages = Array.from(
  new Set(
    (config.services || [])
      .map((s) => toAbsoluteHttpsUrl(s.image))
      .filter(Boolean),
  ),
).slice(0, 1000);

const homeLastmod = getLatestIsoDate(
  ['src/App.tsx', 'src/components', 'public/data/site-config.json', 'index.html'],
  config.updatedAt,
);
const servicesLastmod = getLatestIsoDate(
  ['src/pages/ServicesPage.tsx', 'public/data/site-config.json', 'servicos/index.html'],
  config.updatedAt,
);

const renderImageNodes = (urls) =>
  urls
    .map(
      (imgUrl) => `    <image:image>
      <image:loc>${esc(imgUrl)}</image:loc>
    </image:image>`,
    )
    .join('\n');

const sitemapEntries = seo.robotsIndex === false
  ? ''
  : `  <url>
    <loc>${esc(siteUrl)}/</loc>
    <lastmod>${esc(homeLastmod)}</lastmod>
${renderImageNodes(homeImages)}
  </url>
  <url>
    <loc>${esc(siteUrl)}/servicos/</loc>
    <lastmod>${esc(servicesLastmod)}</lastmod>
${renderImageNodes(servicesImages)}
  </url>`;

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries}
</urlset>
`;
writeFileSync(distSitemapPath, sitemapXml, 'utf-8');
writeFileSync(resolve(root, 'public/sitemap.xml'), sitemapXml, 'utf-8');

console.log(
  '[postbuild-seo] Pre-rendered static HTML (no-JS readable) + SEO + W3C sitemap for',
  siteUrl,
);
