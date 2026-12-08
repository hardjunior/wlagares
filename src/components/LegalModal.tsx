import React from 'react';
import { X, ShieldCheck, Cookie } from 'lucide-react';
import { SiteConfig } from '../types/site';

interface LegalModalProps {
  mode: 'privacy' | 'cookies' | null;
  onClose: () => void;
  config: SiteConfig;
}

export const LegalModal: React.FC<LegalModalProps> = ({ mode, onClose, config }) => {
  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-w-2xl w-full rounded-sm border border-stone-300 bg-white text-ink shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 bg-obsidian px-6 py-4 text-alabaster">
          <div className="flex items-center gap-2.5">
            {mode === 'privacy' ? (
              <ShieldCheck className="h-5 w-5 text-gold" />
            ) : (
              <Cookie className="h-5 w-5 text-gold" />
            )}
            <h3 className="font-display text-lg font-semibold">
              {mode === 'privacy' ? 'Política de Privacidade (RGPD)' : 'Política de Cookies'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela legal"
            className="rounded-sm p-1 text-alabaster/70 hover:text-gold cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6 space-y-4 text-sm leading-relaxed text-ink-muted">
          {mode === 'privacy' ? (
            <>
              <p>
                A <strong className="text-ink">{config.brand.legalName}</strong>, sediada em{' '}
                <strong className="text-ink">{config.contact.addressFull}</strong>, respeita a
                privacidade dos seus clientes e parceiros comerciais, em conformidade com o
                Regulamento Geral sobre a Proteção de Dados (RGPD).
              </p>
              <p>
                <strong className="text-ink">1. Dados recolhidos:</strong> Quando nos contacta por
                telefone, WhatsApp ou correio eletrónico ({config.contact.email}), utilizamos os
                dados fornecidos exclusivamente para elaborar orçamentos, agendar equipas operacionais
                e prestar os serviços contratados.
              </p>
              <p>
                <strong className="text-ink">2. Partilha e conservação:</strong> Não cedemos nem
                vendemos dados pessoais a terceiros. Os dados comerciais são conservados apenas pelo
                período necessário à prestação do serviço e cumprimento das obrigações fiscais e
                legais em vigor em Portugal.
              </p>
              <p>
                <strong className="text-ink">3. Direitos do titular:</strong> Pode solicitar a
                consulta, retificação ou eliminação dos seus dados a qualquer momento através do
                e-mail <strong className="text-ink">{config.contact.email}</strong>.
              </p>
            </>
          ) : (
            <>
              <p>
                O website <strong className="text-ink">{config.seo.siteUrl}</strong> utiliza apenas
                cookies estritamente necessários para funcionamento técnico e memorização de
                preferências de navegação.
              </p>
              <p>
                <strong className="text-ink">Cookies de medição e marketing:</strong> Caso a
                empresa ative ferramentas de análise orgânica (como Google Analytics) ou Meta/Facebook
                Pixel através da sua administração interna, esses cookies ajudam a medir o desempenho
                de campanhas e a melhorar o atendimento comercial.
              </p>
              <p>
                Pode gerir ou limpar os cookies a qualquer momento nas definições do seu navegador.
              </p>
            </>
          )}
        </div>

        <div className="border-t border-stone-200 bg-alabaster px-6 py-3.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-sm bg-obsidian px-4 py-2 text-xs font-semibold uppercase tracking-wider text-alabaster hover:bg-gold hover:text-obsidian cursor-pointer"
          >
            Compreendido
          </button>
        </div>
      </div>
    </div>
  );
};
