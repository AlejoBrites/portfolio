import { ExternalLink } from 'lucide-react';
import { ProjectCard } from '../components/ui/ProjectCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PERSONAL_PROFILE, PROJECTS } from '../data/portfolioData';

export function Projects() {
  return (
    <section
      id="proyectos"
      className="border-y border-border-subtle bg-bg-secondary py-[var(--section-padding)]"
    >
      <div className="layout-container">
        <SectionHeader
          eyebrow="Proyectos"
          title="Proyectos desarrollados"
          subtitle="Aplicaciones reales donde aplico sistemas distribuidos, arquitectura orientada a objetos, persistencia de datos e interfaces modernas."
        />

        <div className="flex flex-col gap-9">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-11 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-slate-900/55 px-7 py-[1.35rem]">
          <p className="text-[0.95rem] text-text-muted">
            Podés explorar más prácticas y repositorios en mi perfil de GitHub.
          </p>
          <a
            href={PERSONAL_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[0.45rem] rounded-xl border border-accent/25 bg-accent-soft px-[1.05rem] py-[0.6rem] text-[0.88rem] font-semibold text-accent transition-all duration-200 hover:-translate-y-px hover:bg-accent/18"
          >
            <span>Ver perfil en GitHub</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
