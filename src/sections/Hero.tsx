import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, ExternalLink, Mail, Terminal } from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/portfolioData';
import styles from './Hero.module.css';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="inicio" className={styles.hero} aria-label="Presentación principal">
      <div className={styles.ambientGlow} aria-hidden="true" />
      <div className={styles.gridBackdrop} aria-hidden="true" />

      <div className={`container ${styles.container}`}>
        <motion.div
          className={styles.content}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.statusPill}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>{PERSONAL_PROFILE.academicStatus}</span>
          </div>

          <p className={styles.greeting}>Hola, soy</p>
          <h1 className={styles.title}>{PERSONAL_PROFILE.name}</h1>

          <p className={styles.roleLine}>
            <span>{PERSONAL_PROFILE.role}</span>
            <span className={styles.roleSeparator} aria-hidden="true">
              /
            </span>
            <span className={styles.roleAccent}>{PERSONAL_PROFILE.secondaryRole}</span>
          </p>

          <p className={styles.summary}>{PERSONAL_PROFILE.heroSummary}</p>

          <div className={styles.ctaGroup}>
            <a href="#proyectos" className={styles.primaryCta}>
              <span>Ver Proyectos</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#contacto" className={styles.secondaryCta}>
              <Mail size={18} aria-hidden="true" />
              <span>Contactarme</span>
            </a>
          </div>

          <div className={styles.quickLinks}>
            <a
              href={PERSONAL_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quickLink}
            >
              <span>GitHub</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <span className={styles.quickDot} aria-hidden="true">
              ·
            </span>
            <a
              href={PERSONAL_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quickLink}
            >
              <span>LinkedIn</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <span className={styles.quickDot} aria-hidden="true">
              ·
            </span>
            <a
              href={PERSONAL_PROFILE.cvUrl}
              download={PERSONAL_PROFILE.cvFileName}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quickLink}
            >
              <Download size={14} aria-hidden="true" />
              <span>Descargar CV</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className={styles.visualColumn}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.codeWindow} role="region" aria-label="Resumen técnico del perfil">
            <div className={styles.windowHeader}>
              <div className={styles.windowDots} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className={styles.windowTab}>
                <Terminal size={13} aria-hidden="true" />
                <span>alejo-brites.profile.ts</span>
              </div>
            </div>

            <pre className={styles.codeBlock}>
              <code>
                <span className={styles.keyword}>const</span>{' '}
                <span className={styles.variable}>developer</span> = {'{\n'}
                {'  '}
                <span className={styles.property}>nombre</span>:{' '}
                <span className={styles.string}>&apos;Alejo Brites&apos;</span>,{'\n'}
                {'  '}
                <span className={styles.property}>formacion</span>:{' '}
                <span className={styles.string}>&apos;Licenciatura en Sistemas&apos;</span>,{'\n'}
                {'  '}
                <span className={styles.property}>backend</span>: [
                <span className={styles.string}>&apos;Java&apos;</span>,{' '}
                <span className={styles.string}>&apos;Spring Boot&apos;</span>,{' '}
                <span className={styles.string}>&apos;JPA&apos;</span>],{'\n'}
                {'  '}
                <span className={styles.property}>frontend</span>: [
                <span className={styles.string}>&apos;React&apos;</span>,{' '}
                <span className={styles.string}>&apos;JavaScript&apos;</span>,{' '}
                <span className={styles.string}>&apos;CSS3&apos;</span>],{'\n'}
                {'  '}
                <span className={styles.property}>databases</span>: [
                <span className={styles.string}>&apos;MySQL&apos;</span>,{' '}
                <span className={styles.string}>&apos;MongoDB&apos;</span>],{'\n'}
                {'  '}
                <span className={styles.property}>foco</span>:{' '}
                <span className={styles.string}>&apos;Arquitectura limpia &amp; calidad&apos;</span>
                {'\n};'}
              </code>
            </pre>

            <div className={styles.windowFooter}>
              <div className={styles.stackSummaryItem}>
                <span className={styles.summaryLabel}>Backend</span>
                <span className={styles.summaryValue}>Java · Spring Ecosystem</span>
              </div>
              <div className={styles.stackSummaryItem}>
                <span className={styles.summaryLabel}>Frontend</span>
                <span className={styles.summaryValue}>React · Web Moderna</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
