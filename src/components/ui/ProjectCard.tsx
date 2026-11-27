import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Code2, ExternalLink } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const isReversed = index % 2 === 1;

  return (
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
        <div className={styles.imageViewport}>
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            className={styles.image}
          />
        </div>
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
  );
}
