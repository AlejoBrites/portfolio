import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../data/portfolioData';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { SectionId } from '../../types/portfolio';
import styles from './Navbar.module.css';

const SECTION_IDS: SectionId[] = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 920) {
        setIsMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <nav className={`container ${styles.nav}`} aria-label="Navegación principal">
        <a href="#inicio" className={styles.brand} onClick={closeMenu} aria-label="Alejo Brites - Ir al inicio">
          <span className={styles.brandBracket}>&lt;</span>
          {PERSONAL_PROFILE.brand}
          <span className={styles.brandBracket}>/&gt;</span>
        </a>

        <ul className={styles.desktopMenu}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className={styles.desktopActions}>
          <a
            href={PERSONAL_PROFILE.cvUrl}
            download={PERSONAL_PROFILE.cvFileName}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cvLink}
          >
            <Download size={16} aria-hidden="true" />
            <span>CV</span>
          </a>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        >
          {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className={styles.backdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation"
              className={styles.mobileDrawer}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className={styles.mobileList}>
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                        onClick={closeMenu}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className={styles.mobileFooter}>
                <a
                  href={PERSONAL_PROFILE.cvUrl}
                  download={PERSONAL_PROFILE.cvFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileCvBtn}
                  onClick={closeMenu}
                >
                  <Download size={18} aria-hidden="true" />
                  <span>Descargar CV (PDF)</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
