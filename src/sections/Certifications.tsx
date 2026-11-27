import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { CertificateCard } from '../components/ui/CertificateCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CERTIFICATES } from '../data/portfolioData';
import type { Certificate, CertificateCategory } from '../types/portfolio';
import styles from './Certifications.module.css';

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
    <section id="certificaciones" className={styles.section}>
      <div className="container">
        <div className={styles.topBar}>
          <SectionHeader
            eyebrow="Certificaciones"
            title="Formación complementaria"
            subtitle="Cursos y certificaciones técnicas completadas en EducaciónIT y Udemy."
          />

          <div className={styles.controlsRow}>
            <div className={styles.filters} role="tablist" aria-label="Filtrar certificaciones">
              {FILTER_OPTIONS.map((filter) => {
                const isSelected = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`${styles.filterBtn} ${isSelected ? styles.filterActive : ''}`}
                    onClick={() => setActiveCategory(filter.id)}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className={styles.navButtons}>
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                className={styles.arrowBtn}
                aria-label="Desplazar certificados hacia la izquierda"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                className={styles.arrowBtn}
                aria-label="Desplazar certificados hacia la derecha"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div ref={trackRef} className={styles.carouselTrack}>
          {filteredCertificates.map((certificate) => (
            <div key={certificate.id} className={styles.slide}>
              <CertificateCard certificate={certificate} onPreview={setSelectedCert} />
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className={styles.modalBackdrop}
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
              className={styles.modalContent}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <div>
                  <span className={styles.modalInstitution}>{selectedCert.institution}</span>
                  <h3 id="cert-modal-title" className={styles.modalTitle}>
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className={styles.closeModalBtn}
                  onClick={() => setSelectedCert(null)}
                  aria-label="Cerrar vista previa"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalImageWrapper}>
                <img
                  src={selectedCert.image}
                  alt={selectedCert.imageAlt}
                  className={styles.modalImage}
                />
              </div>

              <div className={styles.modalFooter}>
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.verifyBtn}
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
