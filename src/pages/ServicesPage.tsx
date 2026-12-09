import { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Package,
  Truck,
  Users,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { SiteConfig } from '../types/site';
import { loadPublishedSiteConfig } from '../utils/siteStore';
import { applySeoAndTracking, trackConversionEvent } from '../utils/tracking';
import { BrandMark } from '../components/BrandMark';
import { DispatchSimulator } from '../components/DispatchSimulator';
import { getInitialClientConfig } from '../utils/initialConfig';

interface ServicesPageProps {
  initialConfig?: SiteConfig;
}

const PRICING_MODELS = [
  {
    id: 'contentor',
    title: 'Carregamento & Descarregamento de Contentores',
    target: 'Para importadores, exportadores e plataformas logísticas',
    model: 'Orçamento por Contentor (20, 40 ou 45 pés) ou Turno',
    details:
      'Valor definido consoante o volume de caixas, peso, tipo de mercadoria (seca ou refrigerada/congelada) e horário (laboral ou pós-laboral).',
    includes: [
      'Equipa manual experiente em estiva e desestiva integral',
      'Separação por lote, referência ou validade durante a descarga',
      'Disponibilidade em turnos diurnos e pós-laborais',
    ],
  },
  {
    id: 'paletizacao',
    title: 'Paletização, Etiquetagem & Cargas Tombadas',
    target: 'Para armazéns, transportadoras e receções de carga',
    model: 'Contratação à Hora (paga apenas o tempo real)',
    details:
      'Modelo flexível à hora para reconstruir paletes tombadas em camião, separar caixas intactas de danificadas, filmar e aplicar etiquetas.',
    includes: [
      'Intervenção rápida em cais para evitar rejeição de entregas',
      'Faturação transparente ajustada às horas efetivas',
      'Conferência de quantidades e identificação de lotes',
    ],
  },
  {
    id: 'mota',
    title: 'Carga e Descarga de Camião com Mota Elétrica',
    target: 'Para operadores de distribuição e armazéns com cais',
    model: 'Por Serviço ou Turno Dedicado',
    details:
      'Movimentação ágil de carga paletizada entre camião, cais e zonas de arrumação com apoio de mota elétrica e equipa operacional.',
    includes: [
      'Redução drástica de tempos de espera de motoristas',
      'Organização sequencial para rotas de distribuição',
      'Integração direta com a equipa do seu armazém',
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: 'Para que tipo de empresas se destinam os serviços da WL Lagares?',
    a: 'Prestamos serviços exclusivamente B2B para empresas de logística, operadores de armazém, importadores, exportadores, distribuidores alimentares (secos e congelados), indústrias e transportadoras na região do Carregado, Azambuja, Alenquer, Vila Franca de Xira, Grande Lisboa e Margem Sul.',
  },
  {
    q: 'Como funciona a contratação e o preço?',
    a: 'Na paletização, separação de caixas e etiquetagem trabalhamos à hora, ajustando a equipa ao tempo exato necessário. No carregamento e descarregamento de contentores de 20 e 40 pés ou operação com mota elétrica, apresentamos orçamento direto por serviço ou turno após indicação da carga e horário.',
  },
  {
    q: 'Trabalham fora do horário normal (pós-laboral ou urgências)?',
    a: 'Sim. Operamos tanto em horário laboral como em horário pós-laboral e sábados sob combinação, precisamente para evitar atrasos na receção/expedição e custos de imobilização de cais ou contentores.',
  },
];

export function ServicesPage({ initialConfig }: ServicesPageProps) {
  const [config, setConfig] = useState<SiteConfig>(() => initialConfig ?? getInitialClientConfig());

  useEffect(() => {
    if (initialConfig) return;
    loadPublishedSiteConfig().then(({ config: loaded }) => {
      setConfig(loaded);
      applySeoAndTracking(loaded);
    });
  }, [initialConfig]);

  const cleanWhatsapp = (config.social.whatsappNumber || config.contact.phonePrimary).replace(
    /\D/g,
    '',
  );
  const waHref = `https://wa.me/${
    cleanWhatsapp.startsWith('351') ? cleanWhatsapp : `351${cleanWhatsapp}`
  }?text=${encodeURIComponent(config.social.whatsappDefaultMessage)}`;

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/95 text-alabaster backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          <a href="/" aria-label={config.brand.name}>
            <BrandMark
              logoUrl={config.brand.logoUrl}
              name={config.brand.name}
              subtitle="Prestação de Serviços"
              light
            />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-alabaster/80">
            <a href="/" className="hover:text-gold transition">
              Início
            </a>
            <a href="/servicos/" className="text-gold font-semibold">
              Serviços e Preços
            </a>
            <a href="/#operacao" className="hover:text-gold transition">
              Operação Real
            </a>
            <a href="/#sobre" className="hover:text-gold transition">
              Sobre Nós
            </a>
            <a href="/#contactos" className="hover:text-gold transition">
              Contactos
            </a>
          </nav>

          <a
            href={`tel:${config.contact.phonePrimary.replace(/\s+/g, '')}`}
            onClick={() => trackConversionEvent('Contact', 'Services Header Phone')}
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition hover:bg-gold-light"
          >
            <Phone className="h-3.5 w-3.5" />
            {config.contact.phonePrimary}
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero / Header da Página de Serviços e Modelos de Preço */}
        <section className="bg-obsidian text-alabaster py-14 sm:py-20 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <a
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-light hover:text-gold mb-6"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar à Página Inicial
            </a>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Ofertas, Serviços & Contratação B2B
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                  Serviços Operacionais, Modelos de Preço e Orçamentos para Empresas.
                </h1>
                <p className="text-base sm:text-lg text-alabaster/80 leading-relaxed">
                  A <strong>{config.brand.name}</strong> destina-se a{' '}
                  <strong>
                    empresas de logística, operadores de armazém, importadores, exportadores e
                    transportadoras
                  </strong>{' '}
                  no Carregado e Distrito de Lisboa que precisam de mão de obra rápida para
                  contentores de 20 e 40 pés, paletização à hora, cargas tombadas e carga com mota
                  elétrica.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-sm font-bold text-obsidian hover:bg-gold-light"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Pedir Orçamento no WhatsApp
                  </a>
                  <a
                    href={`mailto:${config.contact.email}`}
                    className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-semibold text-alabaster hover:border-gold"
                  >
                    <Mail className="h-4 w-4 text-gold" />
                    {config.contact.email}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <DispatchSimulator config={config} />
              </div>
            </div>
          </div>
        </section>

        {/* Modelos de Contratação e Preços */}
        <section className="py-16 sm:py-20 bg-alabaster border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Transparência Comercial
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-obsidian">
                Como funciona a contratação e orçamentação.
              </h2>
              <p className="mt-3 text-base text-ink-muted">
                Cada operação tem exigências próprias de cadência, peso e horário. Trabalhamos com
                modelos claros sem custos ocultos nem fidelizações obrigatórias.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PRICING_MODELS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-sm border border-stone-200 bg-white p-6 sm:p-7 flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-4">
                    <span className="inline-block rounded-sm bg-obsidian px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light">
                      {item.model}
                    </span>
                    <h3 className="font-display text-xl font-bold text-obsidian">{item.title}</h3>
                    <p className="text-xs font-semibold text-amber-800">{item.target}</p>
                    <p className="text-sm text-ink-muted leading-relaxed">{item.details}</p>
                    <ul className="space-y-2 pt-2 border-t border-stone-200">
                      {item.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-sm text-ink">
                          <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-200">
                    <a
                      href={`tel:${config.contact.phonePrimary.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-obsidian hover:text-amber-700"
                    >
                      Consultar valor direto
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Catálogo Completo de Serviços */}
        <section className="py-16 sm:py-20 bg-white border-b border-stone-200">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Catálogo Detalhado
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-obsidian">
                Todos os serviços operacionais WL Lagares
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {config.services.map((srv) => (
                <article
                  key={srv.id}
                  className="rounded-sm border border-stone-200 bg-alabaster/40 overflow-hidden flex flex-col"
                >
                  <div className="h-56 w-full bg-obsidian relative">
                    <img
                      src={srv.image}
                      alt={srv.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-sm bg-obsidian/90 border border-gold/40 px-2.5 py-1 text-xs font-bold text-gold-light">
                      {srv.code} · {srv.billingModel}
                    </span>
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <h3 className="font-display text-xl font-bold text-obsidian">{srv.title}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{srv.description}</p>
                    <ul className="space-y-1.5 pt-2">
                      {srv.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-ink">
                          <CheckCircle2 className="h-3.5 w-3.5 text-amber-700 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Para quem se destina + FAQ */}
        <section className="py-16 sm:py-20 bg-alabaster">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                A Quem Se Destina
              </p>
              <h2 className="font-display text-3xl font-bold text-obsidian">
                Empresas que confiam no nosso reforço operacional
              </h2>
              <div className="space-y-3">
                {[
                  {
                    icon: Package,
                    title: 'Importadores & Exportadores',
                    desc: 'Estiva e desestiva manual de contentores de 20 e 40 pés (secos e refrigerados) sem taxas de demora.',
                  },
                  {
                    icon: Truck,
                    title: 'Transportadoras & Operadores de Cais',
                    desc: 'Recuperação urgente de cargas tombadas, separação de caixas e refazimento de paletes no ato.',
                  },
                  {
                    icon: Users,
                    title: 'Armazéns & Centros de Distribuição',
                    desc: 'Reforço à hora para picos sazonais, etiquetagem, faltas de equipa e carga com mota elétrica.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Indústria & Agroalimentar',
                    desc: 'Manuseamento cuidadoso por lote, validade e referência em ambiente seco ou congelado.',
                  },
                ].map((seg) => {
                  const Icon = seg.icon;
                  return (
                    <div
                      key={seg.title}
                      className="rounded-sm border border-stone-200 bg-white p-4 flex items-start gap-3"
                    >
                      <Icon className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-display text-sm font-bold text-obsidian">{seg.title}</h3>
                        <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">{seg.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Perguntas Frequentes
              </p>
              <h2 className="font-display text-3xl font-bold text-obsidian">
                Dúvidas sobre contratação, horários e zonas
              </h2>
              <div className="space-y-4">
                {FAQ_ITEMS.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-sm border border-stone-200 bg-white p-6 space-y-2"
                  >
                    <h3 className="font-display text-base font-bold text-obsidian">{faq.q}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-sm bg-obsidian text-alabaster p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 text-xs">
                  <p className="flex items-center gap-2 text-gold-light font-semibold">
                    <MapPin className="h-4 w-4" />
                    {config.contact.addressFull}
                  </p>
                  <p className="flex items-center gap-2 text-alabaster/75">
                    <Clock className="h-4 w-4 text-gold" />
                    {config.contact.hoursWeekday}
                  </p>
                </div>
                <a
                  href={`tel:${config.contact.phonePrimary.replace(/\s+/g, '')}`}
                  className="rounded-sm bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian hover:bg-gold-light"
                >
                  Ligar {config.contact.phonePrimary}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#070708] text-alabaster/65 px-5 py-6 text-center text-xs">
        © {new Date().getFullYear()} {config.brand.legalName} ·{' '}
        <a href="/" className="text-gold-light hover:underline">
          Página Inicial
        </a>{' '}
        ·{' '}
        <a href="/dash-admin/" className="text-alabaster/50 hover:text-gold">
          Área Administrativa
        </a>
      </footer>
    </div>
  );
}

export default ServicesPage;
