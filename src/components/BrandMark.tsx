import React from 'react';

interface BrandMarkProps {
  logoUrl?: string;
  name?: string;
  subtitle?: string;
  light?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  logoUrl,
  name = 'WL LAGARES',
  subtitle = 'EMPRESA PRESTADORA DE SERVIÇO',
  light = true,
}) => {
  return (
    <div className="inline-flex items-center gap-3.5 select-none">
      {logoUrl ? (
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-sm border border-gold/40 bg-obsidian flex items-center justify-center">
          <img
            src={logoUrl}
            alt={name}
            className="h-full w-full object-contain scale-125"
          />
        </div>
      ) : (
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-obsidian font-serif text-white">
          <span className="translate-y-1 text-lg leading-none">W</span>
          <span className="mx-1 h-6 w-px bg-gold" aria-hidden="true" />
          <span className="-translate-y-1 text-lg leading-none">L</span>
        </div>
      )}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-serif text-lg font-semibold tracking-[0.14em] uppercase ${
            light ? 'text-alabaster' : 'text-obsidian'
          }`}
        >
          {name}
        </span>
        <span
          className={`text-[10px] font-medium tracking-[0.18em] uppercase ${
            light ? 'text-gold-light' : 'text-ink-muted'
          }`}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
};
