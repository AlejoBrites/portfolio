import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PERSONAL_PROFILE } from '../data/portfolioData';
import styles from './Contact.module.css';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_PROFILE.email}`;
    }
  };

  return (
    <section id="contacto" className={styles.section}>
      <div className="container">
        <SectionHeader
          eyebrow="Contacto"
          title="Hablemos sobre oportunidades y proyectos"
          subtitle="Estoy abierto a propuestas laborales como Software / Full Stack Developer, prácticas profesionales y colaboraciones técnicas."
        />

        <div className={styles.grid}>
          <motion.div
            className={styles.infoColumn}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className={styles.infoHeading}>Canales directos</h3>
            <p className={styles.infoSubtext}>
              ¿Tenés una propuesta o proyecto en mente? Podés escribirme directamente por correo,
              conectar conmigo en LinkedIn o revisar mi actividad en GitHub.
            </p>

            <div className={styles.channels}>
              <div className={styles.channelCard}>
                <div className={styles.channelMain}>
                  <div className={styles.channelIconWrap}>
                    <Mail size={19} aria-hidden="true" />
                  </div>
                  <div className={styles.channelDetails}>
                    <span className={styles.channelLabel}>Correo electrónico</span>
                    <a href={`mailto:${PERSONAL_PROFILE.email}`} className={styles.channelValue}>
                      {PERSONAL_PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.copyBtn}
                  aria-label="Copiar dirección de correo electrónico"
                >
                  {copied ? (
                    <>
                      <Check size={15} aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PERSONAL_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.channelCard} ${styles.interactiveCard}`}
              >
                <div className={styles.channelMain}>
                  <div className={styles.channelIconWrap}>
                    <img
                      src="/logos/linkedin.webp"
                      alt=""
                      aria-hidden="true"
                      className={styles.brandIcon}
                    />
                  </div>
                  <div className={styles.channelDetails}>
                    <span className={styles.channelLabel}>LinkedIn</span>
                    <span className={styles.channelValue}>{PERSONAL_PROFILE.linkedinHandle}</span>
                  </div>
                </div>
                <ExternalLink size={17} className={styles.externalIcon} aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.channelCard} ${styles.interactiveCard}`}
              >
                <div className={styles.channelMain}>
                  <div className={styles.channelIconWrap}>
                    <img
                      src="/logos/git-hub.webp"
                      alt=""
                      aria-hidden="true"
                      className={styles.brandIcon}
                    />
                  </div>
                  <div className={styles.channelDetails}>
                    <span className={styles.channelLabel}>GitHub</span>
                    <span className={styles.channelValue}>{PERSONAL_PROFILE.githubHandle}</span>
                  </div>
                </div>
                <ExternalLink size={17} className={styles.externalIcon} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.form
            name="contacto"
            method="POST"
            action={PERSONAL_PROFILE.formSubmitEndpoint}
            className={styles.form}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <input type="hidden" name="_subject" value="Nuevo mensaje desde tu Portfolio Web" />
            <input type="text" name="_honey" className={styles.honeypot} tabIndex={-1} autoComplete="off" />

            <div className={styles.fieldGroup}>
              <label htmlFor="nombre" className={styles.label}>
                Nombre completo
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Tu nombre"
                required
                autoComplete="name"
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="email" className={styles.label}>
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tucorreo@ejemplo.com"
                required
                autoComplete="email"
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="mensaje" className={styles.label}>
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={5}
                placeholder="Contame sobre tu propuesta o consulta..."
                required
                className={styles.textarea}
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              <span>Enviar Mensaje</span>
              <Send size={17} aria-hidden="true" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
