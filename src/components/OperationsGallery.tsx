import React, { useEffect, useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../types/site';

interface OperationsGalleryProps {
  items: GalleryItem[];
}

const CATEGORIES: { id: 'all' | GalleryItem['category']; label: string }[] = [
  { id: 'all', label: 'Todas as Operações' },
  { id: 'contentores', label: 'Contentores' },
  { id: 'paletizacao', label: 'Paletização & Etiquetas' },
  { id: 'equipa', label: 'Equipa em Cais' },
];

export const OperationsGallery: React.FC<OperationsGalleryProps> = ({ items }) => {
  const [filter, setFilter] = useState<'all' | GalleryItem['category']>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = filter === 'all' ? items : items.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section id="operacao" className="py-20 sm:py-24 bg-obsidian text-alabaster">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Prova Real em Cais
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-alabaster">
              Registos reais das nossas operações.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-alabaster/70">
              Cada fotografia documenta o padrão de organização, segurança e aproveitamento de espaço que levamos para o seu armazém.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilter(cat.id);
                  setLightboxIdx(null);
                }}
                className={`rounded-sm px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                  filter === cat.id
                    ? 'bg-gold text-obsidian'
                    : 'border border-white/15 bg-charcoal text-alabaster/80 hover:border-gold/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <article
              key={item.id}
              className={`group relative overflow-hidden rounded-sm border border-white/10 bg-charcoal ${
                idx === 0 && filtered.length >= 4 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="block w-full text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <div
                  className={`relative w-full overflow-hidden bg-black ${
                    idx === 0 && filtered.length >= 4 ? 'h-72 sm:h-96' : 'h-72'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-90" />
                  <span className="absolute top-4 left-4 rounded-sm bg-obsidian/85 border border-gold/40 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-light tabular-nums">
                    {item.metricBadge}
                  </span>
                  <span className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-sm bg-obsidian/80 text-alabaster opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-alabaster">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-alabaster/70 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Fechar pré-visualização"
            className="absolute top-5 right-5 rounded-sm border border-white/20 bg-charcoal p-2.5 text-alabaster hover:border-gold cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
                  )
                }
                aria-label="Fotografia anterior"
                className="absolute left-3 sm:left-6 rounded-sm border border-white/20 bg-charcoal p-2.5 text-alabaster hover:border-gold cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length))
                }
                aria-label="Fotografia seguinte"
                className="absolute right-3 sm:right-6 rounded-sm border border-white/20 bg-charcoal p-2.5 text-alabaster hover:border-gold cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full overflow-hidden rounded-sm border border-white/15 bg-charcoal">
            <div className="max-h-[72vh] w-full bg-black flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                  {activePhoto.metricBadge}
                </span>
                <h4 className="font-display text-xl font-semibold text-alabaster">
                  {activePhoto.title}
                </h4>
                <p className="mt-1 text-sm text-alabaster/75">{activePhoto.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
