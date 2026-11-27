import { ArrowUp, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../data/portfolioData';
import styles from './Footer.module.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.topRow}>
          <div className={styles.brandBlock}>
            <a href="#inicio" className={styles.brand}>
              <span className={styles.bracket}>&lt;</span>
              {PERSONAL_PROFILE.brand}
              <span className={styles.bracket}>/&gt;</span>
            </a>
            <p className={styles.tagline}>
              {PERSONAL_PROFILE.name} · {PERSONAL_PROFILE.role}
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <ul className={styles.navLinks}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#inicio" className={styles.backToTop} aria-label="Volver al inicio">
            <ArrowUp size={16} aria-hidden="true" />
            <span>Inicio</span>
          </a>
        </div>

        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            © {currentYear} {PERSONAL_PROFILE.name}. Desarrollado con React, Vite y TypeScript.
          </p>

          <div className={styles.socials}>
            <a
              href={`mailto:${PERSONAL_PROFILE.email}`}
              className={styles.socialLink}
              aria-label={`Enviar correo a ${PERSONAL_PROFILE.email}`}
            >
              <Mail size={16} aria-hidden="true" />
              <span>Email</span>
            </a>
            <a
              href={PERSONAL_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              LinkedIn
            </a>
            <a
              href={PERSONAL_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
