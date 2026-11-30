import { motion, useReducedMotion } from 'framer-motion';
import { Database, Layout, Server, Wrench } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { SkillCategoryIcon } from '../types/portfolio';

function renderCategoryIcon(icon: SkillCategoryIcon) {
  switch (icon) {
    case 'server':
      return <Server size={20} aria-hidden="true" />;
    case 'layout':
      return <Layout size={20} aria-hidden="true" />;
    case 'database':
      return <Database size={20} aria-hidden="true" />;
    case 'wrench':
      return <Wrench size={20} aria-hidden="true" />;
  }
}

export function Technologies() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="tecnologias" className="py-[var(--section-padding)]">
      <div className="layout-container">
        <SectionHeader
          eyebrow="Stack Tecnológico"
          title="Tecnologías y herramientas de desarrollo"
          subtitle="Lenguajes, frameworks, motores de bases de datos y herramientas que utilizo en mis proyectos académicos y personales."
        />

        <div className="grid grid-cols-[minmax(0,1fr)] min-[821px]:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.article
              key={category.id}
              className="flex flex-col gap-[1.1rem] rounded-[1.35rem] border border-border-subtle bg-surface p-[clamp(1.35rem,2.5vw,1.85rem)] transition-[border-color,box-shadow,transform] duration-250 ease-smooth hover:-translate-y-0.5 hover:border-border-accent hover:shadow-card-sm"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-[2.4rem] w-[2.4rem] items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-accent">
                    {renderCategoryIcon(category.icon)}
                  </span>
                  <h3 className="text-[1.2rem] font-bold tracking-[-0.02em] text-text-primary">
                    {category.title}
                  </h3>
                </div>
                <span className="rounded-full border border-border-subtle bg-slate-400/8 px-[0.55rem] py-[0.2rem] font-mono text-xs text-text-muted">
                  {category.skills.length}
                </span>
              </div>

              <p className="text-[0.9rem] leading-[1.6] text-text-muted">{category.description}</p>

              <ul
                className="mt-1 flex flex-wrap gap-[0.65rem]"
                aria-label={`Tecnologías de ${category.title}`}
              >
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-[0.55rem] rounded-xl border border-border-subtle bg-slate-900/75 px-[0.85rem] py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:bg-accent/8"
                  >
                    <img
                      src={skill.logo}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="h-5 w-5 shrink-0 object-contain"
                    />
                    <span className="text-[0.88rem] font-medium text-text-primary">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
