export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  highlights: string[];
  billingModel: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'contentores' | 'paletizacao' | 'equipa';
  caption: string;
  metricBadge: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
  serviceTag: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface SocialLinks {
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  googleBusinessUrl: string;
  tiktokUrl: string;
}

export interface SeoAndTracking {
  siteUrl: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  facebookPixelId: string;
  facebookPixelEnabled: boolean;
  googleAnalyticsId: string;
  googleTagManagerId: string;
  googleSiteVerification: string;
  businessTypeSchema: string;
  serviceAreaSchema: string;
  robotsIndex: boolean;
}

export interface AdminSecurity {
  username: string;
  passwordHash: string;
}

export interface SiteConfig {
  version: string;
  updatedAt: string;
  brand: {
    name: string;
    legalName: string;
    tagline: string;
    logoUrl: string;
    faviconUrl: string;
    heroBadge: string;
    heroHeadline: string;
    heroSubheadline: string;
    heroImage: string;
    heroImageAlt: string;
  };
  contact: {
    phonePrimary: string;
    phoneSecondary: string;
    email: string;
    locationShort: string;
    addressFull: string;
    coverageAreas: string[];
    coverageNote: string;
    hoursWeekday: string;
    hoursAfterHours: string;
    nif: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    values: AdvantageItem[];
    founderNote: string;
    founderName: string;
  };
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];
  services: ServiceItem[];
  process: ProcessStep[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  social: SocialLinks;
  seo: SeoAndTracking;
  security: AdminSecurity;
}
