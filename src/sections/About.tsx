import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Code2, Download, GraduationCap, Users } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PERSONAL_PROFILE } from '../data/portfolioData';
import type { AboutHighlight } from '../types/portfolio';

function renderHighlightIcon(icon: AboutHighlight['icon']) {
  switch (icon) {
    case 'graduation':
      return <GraduationCap size={20} aria-hidden="true" />;
    case 'code':
      return <Code2 size={20} aria-hidden="true" />;
    case 'users':
      return <Users size={20} aria-hidden="true" />;
  }
}

export function About() {
  const [downloaded, setDownloaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCvDownload = () => {
    setDownloaded(true);
    window.setTimeout(() => {
      setDownloaded(false);
    }, 2500);
  };

  return (
    <section
      id="sobre-mi"
      className="border-y border-border-subtle bg-bg-secondary py-[var(--section-padding)]"
    >
      <div className="layout-container">
        <SectionHeader
          eyebrow="Sobre mí"
          title="Formación en sistemas y vocación por el desarrollo de software"
          subtitle="Compromiso técnico, aprendizaje continuo y enfoque colaborativo para construir software útil y bien estructurado."
        />

        <div className="grid grid-cols-[minmax(0,1fr)] min-[901px]:grid-cols-[minmax(0,1.35fr)_minmax(0,0.75fr)] items-start gap-[clamp(2rem,5vw,4rem)]">
          <motion.div
            className="flex flex-col gap-9"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-[1.15rem]">
              {PERSONAL_PROFILE.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[clamp(1rem,1.25vw,1.06rem)] leading-[1.75] text-text-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-col gap-[0.9rem]">
              {PERSONAL_PROFILE.aboutHighlights.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 rounded-2xl border border-border-subtle bg-surface px-5 py-[1.15rem] transition-[border-color,transform] duration-250 ease-smooth hover:translate-x-[3px] hover:border-border-accent"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    {renderHighlightIcon(item.icon)}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[0.98rem] font-semibold text-text-primary">{item.title}</h3>
                    <p className="text-[0.9rem] leading-[1.55] text-text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.aside
            className="mx-auto w-full max-w-[24rem] min-[901px]:mx-0 min-[901px]:max-w-none"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col items-center gap-[1.35rem] rounded-[1.35rem] border border-border-default bg-surface p-[1.65rem] text-center shadow-card-md">
              <div className="aspect-square w-full max-w-[16.5rem] overflow-hidden rounded-2xl border-2 border-accent/28 bg-bg-primary">
                <img
                  src={PERSONAL_PROFILE.profileImage}
                  alt={PERSONAL_PROFILE.profileImageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="text-[1.15rem] font-bold text-text-primary">
                  {PERSONAL_PROFILE.fullName}
                </h3>
                <p className="text-[0.88rem] text-text-muted">{PERSONAL_PROFILE.academicStatus}</p>
              </div>

              <a
                href={PERSONAL_PROFILE.cvUrl}
                download={PERSONAL_PROFILE.cvFileName}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCvDownload}
                className={`inline-flex w-full items-center justify-center gap-[0.55rem] rounded-xl px-[1.35rem] py-[0.82rem] text-[0.94rem] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(45,212,191,0.25)] ${
                  downloaded
                    ? 'bg-emerald-500 text-emerald-950'
                    : 'bg-accent text-text-inverse hover:bg-accent-hover'
                }`}
              >
                {downloaded ? (
                  <>
                    <Check size={18} aria-hidden="true" />
                    <span>CV Descargado</span>
                  </>
                ) : (
                  <>
                    <Download size={18} aria-hidden="true" />
                    <span>Descargar CV</span>
                  </>
                )}
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
