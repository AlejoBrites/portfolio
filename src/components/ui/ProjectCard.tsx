import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Code2, ExternalLink, Maximize2, X } from 'lucide-react';
import type { Project } from '../../types/portfolio';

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

  const primaryBtnClass =
    'inline-flex w-full min-[481px]:w-auto items-center justify-center gap-2 rounded-xl bg-accent px-5 py-[0.72rem] text-[0.9rem] font-semibold text-text-inverse transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_8px_22px_rgba(45,212,191,0.25)]';

  const secondaryBtnClass =
    'inline-flex w-full min-[481px]:w-auto items-center justify-center gap-2 rounded-xl border border-border-default bg-white/3 px-5 py-[0.72rem] text-[0.9rem] font-semibold text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:bg-accent-soft hover:text-accent-hover';

  return (
    <>
      <motion.article
        className="group grid grid-cols-[minmax(0,1fr)] min-[901px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center gap-[clamp(1.75rem,3.5vw,3rem)] rounded-[1.35rem] border border-border-subtle bg-surface p-[clamp(1.25rem,3vw,2.25rem)] shadow-card-sm transition-[border-color,box-shadow,transform] duration-300 ease-smooth hover:-translate-y-[3px] hover:border-border-accent hover:shadow-[0_18px_40px_-10px_rgba(2,6,23,0.65),0_0_36px_rgba(45,212,191,0.14)]"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`order-1 flex flex-col overflow-hidden rounded-2xl border border-border-default bg-[#0b101b] ${
            isReversed ? 'min-[901px]:order-2' : ''
          }`}
        >
          <div
            className="flex items-center justify-between border-b border-border-subtle bg-slate-900/95 px-[0.95rem] py-[0.65rem]"
            aria-hidden="true"
          >
            <div className="flex gap-[0.38rem]">
              <span className="h-[0.55rem] w-[0.55rem] rounded-full bg-slate-400/28" />
              <span className="h-[0.55rem] w-[0.55rem] rounded-full bg-slate-400/28" />
              <span className="h-[0.55rem] w-[0.55rem] rounded-full bg-slate-400/28" />
            </div>
            <span className="font-mono text-[0.72rem] text-text-muted">
              {project.name.toLowerCase()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            aria-label={`Ampliar captura del proyecto ${project.name}`}
            className="group/img relative flex min-h-[13.5rem] max-h-[21rem] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#141e33_0%,#090d16_100%)]"
          >
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-auto max-h-[21rem] w-full object-contain object-center transition-transform duration-550 ease-smooth group-hover:scale-[1.025]"
            />
            <span
              className="absolute right-3 bottom-3 inline-flex translate-y-1 items-center gap-[0.35rem] rounded-lg border border-border-default bg-[#090d16]/86 px-[0.65rem] py-[0.35rem] text-xs font-medium text-text-primary opacity-0 backdrop-blur-[8px] transition-all duration-200 group-hover/img:translate-y-0 group-hover/img:opacity-100 group-focus-visible/img:translate-y-0 group-focus-visible/img:opacity-100"
              aria-hidden="true"
            >
              <Maximize2 size={14} />
              <span>Ampliar captura</span>
            </span>
          </button>
        </div>

        <div
          className={`order-2 flex flex-col gap-[1.15rem] ${
            isReversed ? 'min-[901px]:order-1' : ''
          }`}
        >
          <div className="flex flex-col gap-[0.3rem]">
            <span className="font-mono text-[0.76rem] tracking-[0.02em] text-accent">
              {project.context}
            </span>
            <h3 className="text-[clamp(1.5rem,2.5vw,1.95rem)] font-bold leading-[1.2] tracking-[-0.025em] text-text-primary">
              {project.name}
            </h3>
            <p className="text-[0.95rem] font-medium text-text-secondary">{project.subtitle}</p>
          </div>

          <p className="text-[0.96rem] leading-[1.68] text-text-muted">{project.description}</p>

          <ul className="flex flex-col gap-[0.45rem]">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-[0.55rem] text-[0.88rem] text-text-secondary"
              >
                <CheckCircle2
                  size={16}
                  className="mt-[0.2rem] shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <ul
            className="flex flex-wrap gap-2 pt-1"
            aria-label={`Tecnologías utilizadas en ${project.name}`}
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-lg border border-border-subtle bg-slate-400/8 px-[0.7rem] py-[0.32rem] font-mono text-[0.78rem] font-medium text-text-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-col min-[481px]:flex-row flex-wrap gap-3 pt-[0.35rem]">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryBtnClass}
              >
                <ExternalLink size={17} aria-hidden="true" />
                <span>Ver Demo</span>
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={project.demoUrl ? secondaryBtnClass : primaryBtnClass}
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
            className="fixed inset-0 z-[1500] flex items-center justify-center bg-slate-950/86 p-5 backdrop-blur-[8px]"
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
              className="flex max-h-[92vh] w-full max-w-[68rem] flex-col overflow-hidden rounded-[1.35rem] border border-border-default bg-bg-secondary shadow-card-md"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-[1.35rem] py-4">
                <div>
                  <span className="font-mono text-[0.74rem] text-accent">{project.subtitle}</span>
                  <h3
                    id={`project-modal-${project.id}`}
                    className="text-[1.15rem] font-bold text-text-primary"
                  >
                    {project.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  aria-label="Cerrar captura ampliada"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-text-secondary transition-colors duration-200 hover:bg-white/12 hover:text-text-primary"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center justify-center overflow-auto bg-bg-footer p-4">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
