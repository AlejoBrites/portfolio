import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, ExternalLink, Mail, Terminal } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-label="Presentación principal"
      className="relative flex min-h-svh items-center overflow-hidden pt-[calc(var(--nav-height)+1.5rem)] min-[481px]:pt-[calc(var(--nav-height)+2.5rem)] pb-16"
    >
      <div
        className="pointer-events-none absolute -top-[12%] -right-[8%] z-0 h-[min(44rem,90vw)] w-[min(44rem,90vw)] bg-[radial-gradient(circle,rgba(45,212,191,0.11)_0%,rgba(56,189,248,0.06)_38%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_35%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="layout-container relative z-10 grid grid-cols-[minmax(0,1fr)] min-[961px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] items-center gap-[clamp(2.25rem,5vw,4rem)]">
        <motion.div
          className="flex flex-col items-start"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-[1.35rem] inline-flex items-center gap-[0.55rem] rounded-full border border-border-default bg-slate-900/85 px-[0.85rem] py-[0.38rem] text-[0.82rem] font-medium text-text-secondary">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#2dd4bf]" aria-hidden="true" />
            <span>{PERSONAL_PROFILE.academicStatus}</span>
          </div>

          <p className="mb-[0.35rem] font-mono text-[0.95rem] text-accent">Hola, soy</p>
          <h1 className="mb-3 text-[clamp(2.65rem,5.6vw,4.35rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-text-primary">
            {PERSONAL_PROFILE.name}
          </h1>

          <p className="mb-5 flex flex-wrap items-center gap-[0.55rem] text-[clamp(1.15rem,2.2vw,1.45rem)] font-semibold text-text-secondary">
            <span>{PERSONAL_PROFILE.role}</span>
            <span className="font-normal text-text-muted" aria-hidden="true">
              /
            </span>
            <span className="bg-[linear-gradient(135deg,#2dd4bf_0%,#38bdf8_100%)] bg-clip-text text-transparent">
              {PERSONAL_PROFILE.secondaryRole}
            </span>
          </p>

          <p className="mb-8 max-w-[36rem] text-[clamp(1rem,1.35vw,1.1rem)] leading-[1.72] text-text-muted">
            {PERSONAL_PROFILE.heroSummary}
          </p>

          <div className="mb-8 flex w-full min-[481px]:w-auto flex-col min-[481px]:flex-row flex-wrap gap-[0.9rem]">
            <a
              href="#proyectos"
              className="inline-flex w-full min-[481px]:w-auto items-center justify-center gap-[0.55rem] rounded-xl bg-accent px-6 py-[0.85rem] text-[0.95rem] font-semibold text-text-inverse transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_26px_rgba(45,212,191,0.28)]"
            >
              <span>Ver Proyectos</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#contacto"
              className="inline-flex w-full min-[481px]:w-auto items-center justify-center gap-[0.55rem] rounded-xl border border-border-default bg-white/3 px-6 py-[0.85rem] text-[0.95rem] font-semibold text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:bg-accent-soft hover:text-accent-hover"
            >
              <Mail size={18} aria-hidden="true" />
              <span>Contactarme</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.35rem] text-[0.88rem] font-medium text-text-muted transition-colors duration-200 hover:text-accent"
            >
              <span>GitHub</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <span className="text-slate-400/40" aria-hidden="true">
              ·
            </span>
            <a
              href={PERSONAL_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.35rem] text-[0.88rem] font-medium text-text-muted transition-colors duration-200 hover:text-accent"
            >
              <span>LinkedIn</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <span className="text-slate-400/40" aria-hidden="true">
              ·
            </span>
            <a
              href={PERSONAL_PROFILE.cvUrl}
              download={PERSONAL_PROFILE.cvFileName}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.35rem] text-[0.88rem] font-medium text-text-muted transition-colors duration-200 hover:text-accent"
            >
              <Download size={14} aria-hidden="true" />
              <span>Descargar CV</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="w-full"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            role="region"
            aria-label="Resumen técnico del perfil"
            className="max-w-[38rem] min-[961px]:max-w-none overflow-hidden rounded-[1.35rem] border border-border-default bg-[#0d1321]/88 shadow-[0_18px_40px_-10px_rgba(2,6,23,0.65),0_0_36px_rgba(45,212,191,0.14)] backdrop-blur-[16px]"
          >
            <div className="flex items-center justify-between border-b border-border-subtle bg-slate-900/95 px-[1.15rem] py-[0.85rem]">
              <div className="flex gap-[0.42rem]" aria-hidden="true">
                <span className="h-[0.62rem] w-[0.62rem] rounded-full bg-red-400/65" />
                <span className="h-[0.62rem] w-[0.62rem] rounded-full bg-amber-400/65" />
                <span className="h-[0.62rem] w-[0.62rem] rounded-full bg-emerald-400/65" />
              </div>
              <div className="inline-flex items-center gap-[0.4rem] font-mono text-[0.76rem] text-text-muted">
                <Terminal size={13} aria-hidden="true" />
                <span>alejo-brites.profile.ts</span>
              </div>
            </div>

            <pre className="overflow-x-auto p-[clamp(1.15rem,2.5vw,1.65rem)] font-mono text-[clamp(0.76rem,1.1vw,0.86rem)] leading-[1.75] text-text-secondary">
              <code>
                <span className="text-sky-400">const</span>{' '}
                <span className="text-slate-50">developer</span> = {'{\n'}
                {'  '}
                <span className="text-slate-300">nombre</span>:{' '}
                <span className="text-teal-300">&apos;Alejo Brites&apos;</span>,{'\n'}
                {'  '}
                <span className="text-slate-300">formacion</span>:{' '}
                <span className="text-teal-300">&apos;Licenciatura en Sistemas&apos;</span>,{'\n'}
                {'  '}
                <span className="text-slate-300">backend</span>: [
                <span className="text-teal-300">&apos;Java&apos;</span>,{' '}
                <span className="text-teal-300">&apos;Spring Boot&apos;</span>,{' '}
                <span className="text-teal-300">&apos;JPA&apos;</span>],{'\n'}
                {'  '}
                <span className="text-slate-300">frontend</span>: [
                <span className="text-teal-300">&apos;React&apos;</span>,{' '}
                <span className="text-teal-300">&apos;TypeScript&apos;</span>,{' '}
                <span className="text-teal-300">&apos;Tailwind&apos;</span>],{'\n'}
                {'  '}
                <span className="text-slate-300">databases</span>: [
                <span className="text-teal-300">&apos;MySQL&apos;</span>,{' '}
                <span className="text-teal-300">&apos;MongoDB&apos;</span>],{'\n'}
                {'  '}
                <span className="text-slate-300">foco</span>:{' '}
                <span className="text-teal-300">&apos;Arquitectura limpia &amp; calidad&apos;</span>
                {'\n};'}
              </code>
            </pre>

            <div className="grid grid-cols-1 min-[481px]:grid-cols-2 gap-3 border-t border-border-subtle bg-[#090d16]/70 px-5 py-4">
              <div className="flex flex-col gap-[0.15rem]">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-text-muted">
                  Backend
                </span>
                <span className="text-[0.84rem] font-semibold text-text-primary">
                  Java · Spring Ecosystem
                </span>
              </div>
              <div className="flex flex-col gap-[0.15rem]">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.06em] text-text-muted">
                  Frontend
                </span>
                <span className="text-[0.84rem] font-semibold text-text-primary">
                  React · Tailwind CSS
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
