import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Code2, ExternalLink, Maximize2, X } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  useEffect(() => {
    if (!isPreviewOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPreviewOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isPreviewOpen]);

  return (
    <>
      <motion.article
        className={`${styles.card} ${isReversed ? styles.reversed : ''}`}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.previewWrapper}>
          <div className={styles.browserBar} aria-hidden="true">
            <div className={styles.dots}>
              <span />
              <span />
              <span />
            </div>
            <span className={styles.browserTitle}>{project.name.toLowerCase()}</span>
          </div>
          <button
            type="button"
            className={styles.imageViewport}
            onClick={() => setIsPreviewOpen(true)}
            aria-label={`Ampliar captura del proyecto ${project.name}`}
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className={styles.image}
            />
            <span className={styles.zoomHint} aria-hidden="true">
              <Maximize2 size={14} />
              <span>Ampliar captura</span>
            </span>
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.meta}>
            <span className={styles.context}>{project.context}</span>
            <h3 className={styles.title}>{project.name}</h3>
            <p className={styles.subtitle}>{project.subtitle}</p>
          </div>

          <p className={styles.description}>{project.description}</p>

          <ul className={styles.highlights}>
            {project.highlights.map((highlight) => (
              <li key={highlight} className={styles.highlightItem}>
                <CheckCircle2 size={16} className={styles.highlightIcon} aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <ul className={styles.stack} aria-label={`Tecnologías utilizadas en ${project.name}`}>
            {project.technologies.map((tech) => (
              <li key={tech} className={styles.techBadge}>
                {tech}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <ExternalLink size={17} aria-hidden="true" />
                <span>Ver Demo</span>
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={project.demoUrl ? styles.secondaryBtn : styles.primaryBtn}
            >
              <Code2 size={17} aria-hidden="true" />
              <span>Ver Repositorio</span>
            </a>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={() => setIsPreviewOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-modal-${project.id}`}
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
                  <span className={styles.modalContext}>{project.subtitle}</span>
                  <h3 id={`project-modal-${project.id}`} className={styles.modalTitle}>
                    {project.name}
                  </h3>
                </div>
                <button
                  type="button"
                  className={styles.closeModalBtn}
                  onClick={() => setIsPreviewOpen(false)}
                  aria-label="Cerrar captura ampliada"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className={styles.modalImageWrapper}>
                <img src={project.image} alt={project.imageAlt} className={styles.modalImage} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
