import { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
  MessageSquare,
  Quote,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Shield,
  Lock,
  Instagram,
  Facebook,
  Linkedin,
  Globe,
  Package,
  Truck,
  Building2,
  Factory,
} from 'lucide-react';
import { SiteConfig } from './types/site';
import { loadPublishedSiteConfig } from './utils/siteStore';
import { applySeoAndTracking, trackConversionEvent } from './utils/tracking';
import { getInitialClientConfig } from './utils/initialConfig';
import { BrandMark } from './components/BrandMark';
import { DispatchSimulator } from './components/DispatchSimulator';
import { ServiceShowcase } from './components/ServiceShowcase';
import { OperationsGallery } from './components/OperationsGallery';
import { LegalModal } from './components/LegalModal';

interface AppProps {
  initialConfig?: SiteConfig;
}

export function App({ initialConfig }: AppProps) {
  const [config, setConfig] = useState<SiteConfig>(() => initialConfig ?? getInitialClientConfig());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'cookies' | null>(null);
  const [cookieBannerDismissed, setCookieBannerDismissed] = useState<boolean>(true);

  useEffect(() => {
    try {
      setCookieBannerDismissed(localStorage.getItem('wl_cookies_accepted') === '1');
    } catch {
      setCookieBannerDismissed(false);
    }
    if (initialConfig) return;
    let mounted = true;
    loadPublishedSiteConfig().then(({ config: loaded }) => {
      if (!mounted) return;
      setConfig(loaded);
      applySeoAndTracking(loaded);
    });
    return () => {
      mounted = false;
    };
  }, [initialConfig]);

  useEffect(() => {
    if (typeof document === 'undefined' || initialConfig) return;
    applySeoAndTracking(config);
  }, [config, initialConfig]);

  const cleanWhatsapp = (config.social.whatsappNumber || config.contact.phonePrimary).replace(
    /\D/g,
    '',
  );
  const waHref = `https://wa.me/${
    cleanWhatsapp.startsWith('351') ? cleanWhatsapp : `351${cleanWhatsapp}`
  }?text=${encodeURIComponent(config.social.whatsappDefaultMessage)}`;

  const socialItems = [
    { label: 'Facebook', url: config.social.facebookUrl, icon: Facebook },
    { label: 'Instagram', url: config.social.instagramUrl, icon: Instagram },
    { label: 'LinkedIn', url: config.social.linkedinUrl, icon: Linkedin },
    { label: 'Google Maps / Perfil', url: config.social.googleBusinessUrl, icon: Globe },
  ].filter((s) => s.url && s.url.trim().length > 0);

  const acceptCookies = () => {
    try {
      localStorage.setItem('wl_cookies_accepted', '1');
    } catch {
      // ignore
    }
    setCookieBannerDismissed(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/95 text-alabaster backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#inicio" aria-label={config.brand.name}>
            <BrandMark
              logoUrl={config.brand.logoUrl}
              name={config.brand.name}
              subtitle="Prestação de Serviços"
              light
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-alabaster/80">
            <a href="/servicos/" className="hover:text-gold transition">
              Serviços e Preços
            </a>
            <a href="#para-quem" className="hover:text-gold transition">
              Para Quem É
            </a>
            <a href="#operacao" className="hover:text-gold transition">
              Operação Real
            </a>
            <a href="#sobre" className="hover:text-gold transition">
              Sobre Nós
            </a>
            <a href="#contactos" className="hover:text-gold transition">
              Contactos
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <span className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-charcoal px-3 py-1.5 text-xs text-alabaster/75">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              {config.contact.locationShort}
            </span>
            <a
              href={`tel:${config.contact.phonePrimary.replace(/\s+/g, '')}`}
              onClick={() => trackConversionEvent('Contact', 'Header Phone Click')}
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition hover:bg-gold-light"
            >
              <Phone className="h-3.5 w-3.5" />
              {config.contact.phonePrimary}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Abrir menu de navegação"
            className="lg:hidden rounded-sm border border-white/15 p-2 text-alabaster hover:border-gold cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-charcoal px-5 py-5 space-y-3">
            {[
              { href: '/servicos/', label: 'Serviços e Preços' },
              { href: '#para-quem', label: 'Para Quem É' },
              { href: '#operacao', label: 'Operação Real' },
              { href: '#sobre', label: 'Sobre Nós' },
              { href: '#testemunhos', label: 'Testemunhos' },
              { href: '#contactos', label: 'Contactos' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-alabaster/90 hover:text-gold border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={`tel:${config.contact.phonePrimary.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-4 py-3 text-sm font-bold text-obsidian"
              >
                <Phone className="h-4 w-4" />
                Ligar {config.contact.phonePrimary}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-4 py-2.5 text-sm font-medium text-alabaster"
              >
                <MessageSquare className="h-4 w-4 text-gold" />
                WhatsApp Direto
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section id="inicio" className="relative overflow-hidden bg-obsidian text-alabaster">
          <div className="absolute inset-0">
            <img
              src={config.brand.heroImage}
              alt={config.brand.heroImageAlt}
              className="h-full w-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/92 to-obsidian/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />
          </div>

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Narrative & Direct Contact */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-obsidian/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                  <span className="h-2 w-2 rounded-full bg-ready" />
                  {config.brand.heroBadge}
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight text-alabaster">
                  {config.brand.heroHeadline}
                </h1>

                <p className="max-w-2xl text-base sm:text-lg text-alabaster/80 leading-relaxed">
                  {config.brand.heroSubheadline}
                </p>

                <p className="max-w-2xl rounded-sm border-l-2 border-gold bg-charcoal/70 px-4 py-2.5 text-sm text-alabaster/90">
                  <strong className="text-gold-light">Para quem é:</strong> Empresas de logística,
                  armazéns, importadores, exportadores, transportadoras e distribuidores em Lisboa,
                  Carregado e Ribatejo que precisam de equipas operacionais à hora ou por contentor.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={`tel:${config.contact.phonePrimary.replace(/\s+/g, '')}`}
                    onClick={() => trackConversionEvent('Contact', 'Hero Primary Phone')}
                    className="inline-flex items-center gap-2.5 rounded-sm bg-gold px-5 py-3.5 text-sm font-bold text-obsidian transition hover:bg-gold-light"
                  >
                    <Phone className="h-4 w-4" />
                    {config.contact.phonePrimary}
                  </a>
                  {config.contact.phoneSecondary && (
                    <a
                      href={`tel:${config.contact.phoneSecondary.replace(/\s+/g, '')}`}
                      onClick={() => trackConversionEvent('Contact', 'Hero Secondary Phone')}
                      className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-charcoal/80 px-5 py-3.5 text-sm font-semibold text-alabaster transition hover:border-gold"
                    >
                      <Phone className="h-4 w-4 text-gold" />
                      {config.contact.phoneSecondary}
                    </a>
                  )}
                  <a
                    href="/servicos/"
                    className="inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-obsidian/70 px-4 py-3.5 text-sm font-semibold text-gold-light transition hover:bg-gold hover:text-obsidian"
                  >
                    Ver Serviços e Preços
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-alabaster/65">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    Horário laboral e pós-laboral
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    Paletização & etiquetagem à hora
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-gold" />
                    Contacto direto sem burocracias
                  </span>
                </div>
              </div>

              {/* Right Interactive Dispatch Simulator */}
              <div className="lg:col-span-5">
                <DispatchSimulator config={config} />
              </div>
            </div>
          </div>

          {/* Operational Proof Metrics Strip */}
          <div className="relative border-t border-white/10 bg-charcoal/85 backdrop-blur-sm">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {config.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="border-l-2 border-gold/50 pl-4"
                >
                  <p className="font-display text-xl sm:text-2xl font-bold text-gold-light tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-sm font-semibold text-alabaster mt-0.5">{m.label}</p>
                  <p className="text-xs text-alabaster/60 mt-0.5">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARA QUEM É (TARGET AUDIENCE B2B) */}
        <section id="para-quem" className="py-14 sm:py-16 bg-white border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Para Quem Prestamos Serviços
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-obsidian">
                  Soluções B2B desenhadas para empresas com operação logística ativa.
                </h2>
              </div>
              <a
                href="/servicos/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-amber-700 shrink-0"
              >
                Ver ofertas e modelos de preço
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: Building2,
                  title: 'Operadores Logísticos e Armazéns',
                  desc: 'Para equipas de cais no Carregado, Azambuja e Grande Lisboa que precisam de reforço imediato em picos de expedição ou faltas de pessoal.',
                },
                {
                  icon: Package,
                  title: 'Importadores e Exportadores',
                  desc: 'Para empresas que recebem ou expedem contentores marítimos de 20 e 40 pés (secos ou refrigerados) e precisam de descarga manual rápida.',
                },
                {
                  icon: Truck,
                  title: 'Transportadoras e Distribuidores',
                  desc: 'Para resolver paletes tombadas dentro de camiões, separar caixas danificadas e acelerar descargas com mota elétrica.',
                },
                {
                  icon: Factory,
                  title: 'Indústria e Setor Agroalimentar',
                  desc: 'Para operações que exigem paletização à hora, filmagem segura e etiquetagem rigorosa por lote e validade.',
                },
              ].map((aud) => {
                const Icon = aud.icon;
                return (
                  <article
                    key={aud.title}
                    className="rounded-sm border border-stone-200 bg-alabaster/50 p-5"
                  >
                    <Icon className="h-5 w-5 text-gold mb-3" />
                    <h3 className="font-display text-base font-bold text-obsidian">{aud.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">{aud.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* INTERACTIVE SERVICES SHOWCASE */}
        <ServiceShowcase
          services={config.services}
          primaryPhone={config.contact.phonePrimary}
        />

        {/* OPERATIONAL WORKFLOW (HOW IT WORKS) */}
        <section className="py-16 sm:py-20 bg-white border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Método de Trabalho
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-obsidian">
                  Do contacto ao contentor fechado em 4 etapas.
                </h2>
              </div>
              <p className="max-w-md text-sm text-ink-muted">
                Fluxo pensado para diretores de armazém e operadores logísticos que precisam de previsibilidade e rapidez.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {config.process.map((step) => (
                <div
                  key={step.step}
                  className="relative rounded-sm border border-stone-200 bg-alabaster/60 p-6"
                >
                  <span className="font-serif text-4xl font-bold text-gold/80 tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-obsidian">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REAL OPERATIONS GALLERY */}
        <OperationsGallery items={config.gallery} />

        {/* ABOUT US & WHY WL LAGARES + COVERAGE */}
        <section id="sobre" className="py-20 sm:py-24 bg-alabaster border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Company Story */}
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  {config.about.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-obsidian leading-tight">
                  {config.about.title}
                </h2>
                <p className="text-lg font-medium text-ink leading-relaxed">
                  {config.about.lead}
                </p>
                <div className="space-y-4 text-base text-ink-muted leading-relaxed">
                  {config.about.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {/* Founder Quote Callout */}
                <blockquote className="border-l-4 border-gold bg-white p-5 rounded-r-sm shadow-xs">
                  <p className="font-serif text-xl italic text-obsidian leading-snug">
                    “{config.about.founderNote}”
                  </p>
                  <footer className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    — {config.about.founderName}
                  </footer>
                </blockquote>
              </div>

              {/* Right 4 Pillars + Coverage Box */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-white rounded-sm border border-stone-200 p-6 sm:p-7 shadow-xs">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-5">
                    Porquê Escolher a WL Lagares?
                  </p>
                  <div className="divide-y divide-stone-200">
                    {config.about.values.map((val, idx) => (
                      <div key={val.id} className={idx === 0 ? 'pb-4' : 'py-4 last:pb-0'}>
                        <h3 className="font-display text-base font-bold text-obsidian flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-gold shrink-0" />
                          {val.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-ink-muted leading-relaxed pl-4">
                          {val.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Regional Coverage Card */}
                <div className="rounded-sm bg-obsidian text-alabaster p-6 sm:p-7 border border-gold/30">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                        Área de Atuação Logística
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold">
                        Base no {config.contact.locationShort}
                      </h3>
                    </div>
                    <MapPin className="h-6 w-6 text-gold shrink-0" />
                  </div>
                  <p className="mt-3 text-sm text-alabaster/75 leading-relaxed">
                    {config.contact.coverageNote}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {config.contact.coverageAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-sm border border-white/15 bg-charcoal px-3 py-1.5 text-xs font-medium text-alabaster/90"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="testemunhos" className="py-20 sm:py-24 bg-white border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Confiança no Setor
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-obsidian">
                O impacto operacional segundo quem gere armazéns e cais.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {config.testimonials.map((t) => (
                <article
                  key={t.id}
                  className="flex flex-col justify-between rounded-sm border border-stone-200 bg-alabaster/50 p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Quote className="h-6 w-6 text-gold" />
                      <span className="rounded-sm bg-obsidian px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-light">
                        {t.serviceTag}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-ink leading-relaxed">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-stone-200">
                    <p className="font-display text-sm font-bold text-obsidian">{t.author}</p>
                    <p className="text-xs text-ink-muted">
                      {t.role} · {t.company}
                    </p>
                    <p className="text-[11px] font-medium text-amber-800 mt-0.5">{t.location}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* DIRECT CONTACT & CTA SECTION */}
        <section id="contactos" className="py-20 sm:py-24 bg-obsidian text-alabaster">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Agendamento & Orçamentos
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                  Tem um contentor ou carga tombada para resolver? Fale diretamente connosco.
                </h2>
                <p className="text-base text-alabaster/75 max-w-2xl leading-relaxed">
                  Indique o tipo de serviço pretendido, o horário (laboral ou pós-laboral) e uma
                  estimativa do trabalho. Respondemos rapidamente com disponibilidade e orçamento.
                </p>

                <div className="pt-3 flex flex-wrap gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversionEvent('Lead', 'Bottom WhatsApp CTA')}
                    className="inline-flex items-center gap-2.5 rounded-sm bg-gold px-6 py-3.5 text-sm font-bold text-obsidian transition hover:bg-gold-light"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Falar no WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${config.contact.email}`}
                    onClick={() => trackConversionEvent('Contact', 'Bottom Email CTA')}
                    className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-charcoal px-6 py-3.5 text-sm font-semibold text-alabaster transition hover:border-gold"
                  >
                    <Mail className="h-4 w-4 text-gold" />
                    Enviar E-mail
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-sm border border-white/15 bg-charcoal p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-alabaster/55">
                      Telefones Diretos (Rede Móvel Nacional)
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={`tel:${config.contact.phonePrimary.replace(/\s+/g, '')}`}
                        className="font-display text-lg font-bold text-alabaster hover:text-gold tabular-nums"
                      >
                        {config.contact.phonePrimary}
                      </a>
                      {config.contact.phoneSecondary && (
                        <a
                          href={`tel:${config.contact.phoneSecondary.replace(/\s+/g, '')}`}
                          className="font-display text-lg font-bold text-alabaster hover:text-gold tabular-nums"
                        >
                          {config.contact.phoneSecondary}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/10 pt-4">
                  <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-alabaster/55">E-mail</p>
                    <a
                      href={`mailto:${config.contact.email}`}
                      className="mt-1 block text-sm sm:text-base font-medium text-alabaster hover:text-gold break-all"
                    >
                      {config.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/10 pt-4">
                  <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-alabaster/55">Localização</p>
                    <p className="mt-1 text-sm text-alabaster">{config.contact.addressFull}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-white/10 pt-4">
                  <Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-alabaster/55">Horário</p>
                    <p className="mt-1 text-sm text-alabaster">{config.contact.hoursWeekday}</p>
                    <p className="mt-0.5 text-xs text-alabaster/65">
                      {config.contact.hoursAfterHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#070708] text-alabaster/75">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-4">
            <BrandMark
              logoUrl={config.brand.logoUrl}
              name={config.brand.name}
              subtitle="Empresa Prestadora de Serviço"
              light
            />
            <p className="text-xs leading-relaxed text-alabaster/60 max-w-sm">
              {config.brand.legalName}. Serviços operacionais de carga e descarga de contentores,
              paletização à hora, recuperação de cargas tombadas e mota elétrica no Carregado,
              Distrito de Lisboa.
            </p>
            {socialItems.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {socialItems.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-charcoal px-3 py-1.5 text-xs text-alabaster/80 hover:border-gold hover:text-gold"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="md:col-span-4 space-y-2 text-xs">
            <p className="font-semibold uppercase tracking-wider text-alabaster mb-2">
              Contactos & Morada
            </p>
            <p>{config.contact.addressFull}</p>
            <p className="tabular-nums">
              Tel: {config.contact.phonePrimary}
              {config.contact.phoneSecondary ? ` / ${config.contact.phoneSecondary}` : ''}
            </p>
            <p>{config.contact.email}</p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <p className="font-semibold uppercase tracking-wider text-alabaster mb-2">
              Navegação & Legal
            </p>
            <a
              href="/servicos/"
              className="block text-gold-light hover:underline pb-1"
            >
              Serviços e Modelos de Preço
            </a>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="flex items-center gap-1.5 hover:text-gold cursor-pointer"
            >
              <Shield className="h-3.5 w-3.5 text-gold" />
              Política de Privacidade
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('cookies')}
              className="flex items-center gap-1.5 hover:text-gold cursor-pointer"
            >
              Política de Cookies
            </button>
            <a
              href="/dash-admin/"
              className="inline-flex items-center gap-1.5 pt-2 text-alabaster/45 hover:text-gold transition"
            >
              <Lock className="h-3 w-3" />
              Área Administrativa
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 px-5 py-4 text-center text-[11px] text-alabaster/45">
          © {new Date().getFullYear()} {config.brand.name} · Todos os direitos reservados ·{' '}
          {config.seo.siteUrl}
        </div>
      </footer>

      {/* Floating WhatsApp Quick Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversionEvent('Lead', 'Floating WhatsApp')}
        aria-label="Contactar WL Lagares via WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-ready px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xl border border-emerald-400/30 transition hover:scale-105 hover:bg-emerald-600"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Cookie Notice */}
      {!cookieBannerDismissed && (
        <div className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-md z-40 rounded-sm border border-gold/30 bg-charcoal/95 p-4 text-xs text-alabaster shadow-2xl backdrop-blur-md">
          <p className="leading-relaxed text-alabaster/80">
            Este website utiliza cookies essenciais e ferramentas de análise para melhorar o seu
            atendimento.{' '}
            <button
              type="button"
              onClick={() => setLegalModal('cookies')}
              className="underline text-gold-light hover:text-gold cursor-pointer"
            >
              Saber mais
            </button>
            .
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={acceptCookies}
              className="rounded-sm bg-gold px-3 py-1.5 font-semibold text-obsidian hover:bg-gold-light cursor-pointer"
            >
              Aceitar
            </button>
            <button
              type="button"
              onClick={acceptCookies}
              className="rounded-sm border border-white/15 px-3 py-1.5 text-alabaster/75 hover:border-white/40 cursor-pointer"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <LegalModal mode={legalModal} onClose={() => setLegalModal(null)} config={config} />
    </div>
  );
}
export default App;
