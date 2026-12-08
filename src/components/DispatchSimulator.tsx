import React, { useState } from 'react';
import { MessageSquare, Mail, Clock, MapPin, PackageCheck, ArrowUpRight } from 'lucide-react';
import { SiteConfig } from '../types/site';
import { trackConversionEvent } from '../utils/tracking';

interface DispatchSimulatorProps {
  config: SiteConfig;
}

const SERVICE_OPTIONS = [
  'Carregamento / Descarga Contentor 20 pés',
  'Carregamento / Descarga Contentor 40 pés',
  'Recuperação de Carga Tombada / Paletização à Hora',
  'Carga / Descarga de Camião com Mota Elétrica',
  'Reforço de Equipa / Etiquetagem',
];

const SHIFT_OPTIONS = [
  'Horário Laboral',
  'Horário Pós-Laboral / Noturno',
  'Urgência Imediata (Hoje)',
  'Sábado / Fim de Semana',
];

export const DispatchSimulator: React.FC<DispatchSimulatorProps> = ({ config }) => {
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [shift, setShift] = useState(SHIFT_OPTIONS[0]);
  const [zone, setZone] = useState(config.contact.coverageAreas[0] || 'Carregado & Alenquer');
  const [estimate, setEstimate] = useState('1 contentor / equipa de 2-3 operacionais');
  const [notes, setNotes] = useState('');

  const buildSummaryText = () => {
    const lines = [
      `Olá ${config.brand.name}, gostaria de consultar disponibilidade e orçamento:`,
      `• Serviço: ${serviceType}`,
      `• Turno pretendido: ${shift}`,
      `• Localização: ${zone}`,
      `• Volume / Estimativa: ${estimate || 'A definir'}`,
    ];
    if (notes.trim()) {
      lines.push(`• Observações: ${notes.trim()}`);
    }
    return lines.join('\n');
  };

  const handleWhatsApp = () => {
    trackConversionEvent('Lead', `WhatsApp Simulator - ${serviceType}`);
    const cleanPhone = (config.social.whatsappNumber || config.contact.phonePrimary).replace(/\D/g, '');
    const phoneWithCountry = cleanPhone.startsWith('351') ? cleanPhone : `351${cleanPhone}`;
    const url = `https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(buildSummaryText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmail = () => {
    trackConversionEvent('Contact', `Email Simulator - ${serviceType}`);
    const subject = `Pedido de Disponibilidade · ${serviceType} (${zone})`;
    const url = `mailto:${config.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildSummaryText())}`;
    window.location.href = url;
  };

  return (
    <div className="rounded-sm border border-gold/30 bg-charcoal/95 p-6 sm:p-7 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
            Simulador Rápido de Serviço
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-alabaster">
            Pedir Disponibilidade & Orçamento
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ready/40 bg-ready/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Resposta Direta
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="sim-service"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-alabaster/80"
          >
            <PackageCheck className="h-3.5 w-3.5 text-gold" />
            Tipo de Operação
          </label>
          <select
            id="sim-service"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full rounded-sm border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-alabaster focus:border-gold focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="sim-shift"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-alabaster/80"
            >
              <Clock className="h-3.5 w-3.5 text-gold" />
              Horário / Turno
            </label>
            <select
              id="sim-shift"
              value={shift}
              onChange={(e) => setShift(e.target.value)}
              className="w-full rounded-sm border border-white/15 bg-obsidian px-3 py-2.5 text-sm text-alabaster focus:border-gold focus:outline-none"
            >
              {SHIFT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sim-zone"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-alabaster/80"
            >
              <MapPin className="h-3.5 w-3.5 text-gold" />
              Zona do Armazém
            </label>
            <select
              id="sim-zone"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
              className="w-full rounded-sm border border-white/15 bg-obsidian px-3 py-2.5 text-sm text-alabaster focus:border-gold focus:outline-none"
            >
              {config.contact.coverageAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="sim-estimate" className="mb-1.5 block text-xs font-medium text-alabaster/80">
            Estimativa do Trabalho (ex.: nº de horas, paletes ou contentores)
          </label>
          <input
            id="sim-estimate"
            type="text"
            value={estimate}
            onChange={(e) => setEstimate(e.target.value)}
            placeholder="Ex.: 2 contentores de 40 pés ou 4 horas de paletização"
            className="w-full rounded-sm border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-alabaster placeholder:text-white/35 focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sim-notes" className="mb-1.5 block text-xs font-medium text-alabaster/80">
            Detalhe Adicional (opcional)
          </label>
          <input
            id="sim-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ex.: carga congelada, paletes tombadas, etiquetagem..."
            className="w-full rounded-sm border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-alabaster placeholder:text-white/35 focus:border-gold focus:outline-none"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-4 py-3 text-sm font-semibold text-obsidian transition hover:bg-gold-light cursor-pointer"
          >
            <MessageSquare className="h-4 w-4" />
            Enviar por WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleEmail}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium text-alabaster transition hover:border-gold/60 hover:bg-white/10 cursor-pointer"
          >
            <Mail className="h-4 w-4 text-gold" />
            E-mail
          </button>
        </div>

        <p className="text-[11px] leading-relaxed text-alabaster/55">
          Sem formulários demorados: o seu pedido segue pronto com os dados da carga para resposta rápida da equipa no Carregado.
        </p>
      </div>
    </div>
  );
};
