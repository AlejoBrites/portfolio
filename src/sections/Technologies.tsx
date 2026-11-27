import { motion, useReducedMotion } from 'framer-motion';
import { Database, Layout, Server, Wrench } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { SkillCategoryIcon } from '../types/portfolio';
import styles from './Technologies.module.css';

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
    <section id="tecnologias" className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow="Stack Tecnológico"
          title="Tecnologías y herramientas de desarrollo"
          subtitle="Lenguajes, frameworks, motores de bases de datos y herramientas que utilizo en mis proyectos académicos y personales."
        />

        <div className={styles.grid}>
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.article
              key={category.id}
              className={styles.card}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.titleRow}>
                  <span className={styles.iconWrapper}>{renderCategoryIcon(category.icon)}</span>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                </div>
                <span className={styles.countBadge}>{category.skills.length}</span>
              </div>

              <p className={styles.categoryDescription}>{category.description}</p>

              <ul className={styles.skillList} aria-label={`Tecnologías de ${category.title}`}>
                {category.skills.map((skill) => (
                  <li key={skill.name} className={styles.skillItem}>
                    <img
                      src={skill.logo}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className={styles.skillLogo}
                    />
                    <span className={styles.skillName}>{skill.name}</span>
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
