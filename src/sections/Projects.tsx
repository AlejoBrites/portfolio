import { ExternalLink } from 'lucide-react';
import { ProjectCard } from '../components/ui/ProjectCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PERSONAL_PROFILE, PROJECTS } from '../data/portfolioData';
import styles from './Projects.module.css';

export function Projects() {
  return (
    <section id="proyectos" className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow="Proyectos"
          title="Proyectos desarrollados"
          subtitle="Aplicaciones reales donde aplico arquitectura orientada a objetos, persistencia de datos y desarrollo de interfaces modernas."
        />

        <div className={styles.projectList}>
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className={styles.moreWrapper}>
          <p className={styles.moreText}>
            Podés explorar más prácticas y repositorios en mi perfil de GitHub.
          </p>
          <a
            href={PERSONAL_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubProfileLink}
          >
            <span>Ver perfil en GitHub</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
