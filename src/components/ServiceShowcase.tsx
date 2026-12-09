import React, { useState } from 'react';
import { Check, Phone, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types/site';
import { trackConversionEvent } from '../utils/tracking';

interface ServiceShowcaseProps {
  services: ServiceItem[];
  primaryPhone: string;
}

export const ServiceShowcase: React.FC<ServiceShowcaseProps> = ({ services, primaryPhone }) => {
  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? '');
  const current = services.find((s) => s.id === activeId) ?? services[0];

  if (!current) return null;

  return (
    <section id="servicos" className="py-20 sm:py-24 bg-alabaster border-b border-stone-200">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Demonstração de Serviços
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-obsidian">
            O que fazemos no terreno para manter a sua logística em movimento.
          </h2>
          <p className="mt-4 text-base text-ink-muted leading-relaxed">
            Selecione uma frente operacional para ver como a equipa WL Lagares atua em cais, contentores e armazéns, ou{' '}
            <a href="/servicos/" className="font-semibold text-obsidian underline decoration-gold underline-offset-4 hover:text-amber-800">
              consulte a página completa de Serviços e Modelos de Preço
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left selector rail */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Lista de serviços">
            {services.map((service) => {
              const selected = service.id === current.id;
              return (
                <button
                  key={service.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`w-full text-left p-5 rounded-sm border transition cursor-pointer ${
                    selected
                      ? 'bg-obsidian text-alabaster border-gold shadow-lg'
                      : 'bg-white text-ink border-stone-200 hover:border-gold/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-display text-sm font-bold tabular-nums ${
                          selected ? 'text-gold-light' : 'text-gold'
                        }`}
                      >
                        {service.code}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold leading-snug">
                          {service.shortTitle}
                        </h3>
                        <p
                          className={`mt-1.5 text-sm leading-relaxed ${
                            selected ? 'text-alabaster/75' : 'text-ink-muted'
                          }`}
                        >
                          {service.summary}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 mt-1 transition-transform ${
                        selected ? 'text-gold translate-x-0.5' : 'text-stone-400'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right active operational stage */}
          <div className="lg:col-span-7 rounded-sm border border-stone-200 bg-white overflow-hidden shadow-sm">
            <div className="relative h-64 sm:h-80 w-full bg-obsidian overflow-hidden">
              <img
                src={current.image}
                alt={current.imageAlt}
                className="h-full w-full object-cover transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-block rounded-sm bg-gold px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-obsidian">
                    {current.billingModel}
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-alabaster">
                    {current.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-base leading-relaxed text-ink">{current.description}</p>

              <div className="border-t border-stone-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted mb-3">
                  Incluído na Operação
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {current.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-obsidian">
                        <Check className="h-3.5 w-3.5 text-amber-700" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-5">
                <span className="text-sm text-ink-muted">
                  Precisa desta equipa em horário laboral ou pós-laboral?
                </span>
                <a
                  href={`tel:${primaryPhone.replace(/\s+/g, '')}`}
                  onClick={() => trackConversionEvent('Contact', `Phone CTA - ${current.shortTitle}`)}
                  className="inline-flex items-center gap-2 rounded-sm bg-obsidian px-5 py-2.5 text-sm font-semibold text-alabaster transition hover:bg-gold hover:text-obsidian"
                >
                  <Phone className="h-4 w-4" />
                  Ligar {primaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
