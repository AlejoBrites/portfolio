import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { CertificateCard } from '../components/ui/CertificateCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CERTIFICATES } from '../data/portfolioData';
import type { Certificate, CertificateCategory } from '../types/portfolio';

interface FilterOption {
  id: CertificateCategory;
  label: string;
}

const FILTER_OPTIONS: FilterOption[] = [
  { id: 'all', label: 'Todos' },
  { id: 'frontend', label: 'Frontend & Web' },
  { id: 'backend-data', label: 'POO & Datos' },
  { id: 'tools-ai', label: 'Git & IA' },
];

export function Certifications() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('all');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredCertificates = useMemo(() => {
    if (activeCategory === 'all') return CERTIFICATES;
    return CERTIFICATES.filter((cert) => cert.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const container = trackRef.current;
    if (!container) return;
    const scrollAmount = Math.max(container.clientWidth * 0.82, 280);
    container.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="certificaciones" className="py-[var(--section-padding)]">
      <div className="layout-container">
        <div className="flex flex-col">
          <SectionHeader
            eyebrow="Certificaciones"
            title="Formación complementaria"
            subtitle="Cursos y certificaciones técnicas completadas en EducaciónIT y Udemy."
          />

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar certificaciones">
              {FILTER_OPTIONS.map((filter) => {
                const isSelected = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`rounded-full border px-[0.95rem] py-[0.48rem] text-[0.85rem] transition-colors duration-200 ${
                      isSelected
                        ? 'border-accent bg-accent font-semibold text-text-inverse'
                        : 'border-border-subtle bg-white/3 font-medium text-text-muted hover:border-border-default hover:text-text-primary'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden min-[641px]:flex items-center gap-[0.55rem]">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Desplazar certificados hacia la izquierda"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-default bg-surface text-text-primary transition-all duration-200 hover:-translate-y-px hover:border-border-accent hover:bg-accent-soft hover:text-accent"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Desplazar certificados hacia la derecha"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-default bg-surface text-text-primary transition-all duration-200 hover:-translate-y-px hover:border-border-accent hover:bg-accent-soft hover:text-accent"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="grid min-w-0 w-full grid-flow-col auto-cols-[88%] min-[641px]:auto-cols-[calc((100%-1.25rem)/2)] min-[1025px]:auto-cols-[calc((100%-2.5rem)/3)] gap-5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory pb-[0.85rem] [scrollbar-color:rgba(148,163,184,0.25)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-400/25"
        >
          {filteredCertificates.map((certificate) => (
            <div key={certificate.id} className="h-full snap-start">
              <CertificateCard certificate={certificate} onPreview={setSelectedCert} />
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 z-[1500] flex items-center justify-center bg-slate-950/84 p-5 backdrop-blur-[8px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={() => setSelectedCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              className="flex max-h-[92vh] w-full max-w-[52rem] flex-col overflow-hidden rounded-[1.35rem] border border-border-default bg-bg-secondary shadow-card-md"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-[1.35rem] py-[1.1rem]">
                <div>
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-accent">
                    {selectedCert.institution}
                  </span>
                  <h3 id="cert-modal-title" className="text-[1.1rem] font-bold text-text-primary">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Cerrar vista previa"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-text-secondary transition-colors duration-200 hover:bg-white/12 hover:text-text-primary"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center justify-center overflow-auto bg-bg-footer p-4">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.imageAlt}
                  className="max-h-[65vh] w-auto rounded-lg object-contain"
                />
              </div>

              <div className="flex justify-end border-t border-border-subtle px-[1.35rem] py-4">
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-[1.15rem] py-[0.65rem] text-[0.88rem] font-semibold text-text-inverse transition-colors duration-200 hover:bg-accent-hover"
                >
                  <span>Abrir credencial oficial</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
