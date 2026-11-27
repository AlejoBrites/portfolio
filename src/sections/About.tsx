import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Code2, Download, GraduationCap, Users } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PERSONAL_PROFILE } from '../data/portfolioData';
import type { AboutHighlight } from '../types/portfolio';
import styles from './About.module.css';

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
    <section id="sobre-mi" className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow="Sobre mí"
          title="Formación en sistemas y vocación por el desarrollo de software"
          subtitle="Compromiso técnico, aprendizaje continuo y enfoque colaborativo para construir software útil y bien estructurado."
        />

        <div className={styles.layout}>
          <motion.div
            className={styles.textColumn}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.paragraphs}>
              {PERSONAL_PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className={styles.highlightsGrid}>
              {PERSONAL_PROFILE.aboutHighlights.map((item) => (
                <div key={item.id} className={styles.highlightCard}>
                  <div className={styles.iconBox}>{renderHighlightIcon(item.icon)}</div>
                  <div className={styles.highlightText}>
                    <h3 className={styles.highlightTitle}>{item.title}</h3>
                    <p className={styles.highlightDesc}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.aside
            className={styles.profileColumn}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.profileCard}>
              <div className={styles.photoFrame}>
                <img
                  src={PERSONAL_PROFILE.profileImage}
                  alt={PERSONAL_PROFILE.profileImageAlt}
                  loading="lazy"
                  decoding="async"
                  className={styles.photo}
                />
              </div>

              <div className={styles.profileMeta}>
                <h3 className={styles.profileName}>{PERSONAL_PROFILE.fullName}</h3>
                <p className={styles.profileDegree}>{PERSONAL_PROFILE.academicStatus}</p>
              </div>

              <a
                href={PERSONAL_PROFILE.cvUrl}
                download={PERSONAL_PROFILE.cvFileName}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCvDownload}
                className={`${styles.cvButton} ${downloaded ? styles.cvButtonSuccess : ''}`}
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
