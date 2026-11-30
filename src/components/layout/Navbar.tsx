import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../data/portfolioData';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { SectionId } from '../../types/portfolio';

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
    <header
      className={`fixed inset-x-0 top-0 z-[1000] flex h-[var(--nav-height)] items-center border-b backdrop-blur-[14px] transition-[background-color,border-color,box-shadow] duration-250 ${
        isScrolled
          ? 'border-border-subtle bg-[#090d16]/88 shadow-[0_8px_30px_rgba(2,6,23,0.45)]'
          : 'border-transparent bg-[#090d16]/65'
      }`}
    >
      <nav className="layout-container flex items-center justify-between gap-6" aria-label="Navegación principal">
        <a
          href="#inicio"
          onClick={closeMenu}
          aria-label="Alejo Brites - Ir al inicio"
          className="inline-flex shrink-0 items-center gap-[0.15rem] font-mono text-[1.25rem] font-bold tracking-[-0.02em] text-text-primary transition-colors duration-200 hover:text-accent-hover"
        >
          <span className="font-semibold text-accent">&lt;</span>
          {PERSONAL_PROFILE.brand}
          <span className="font-semibold text-accent">/&gt;</span>
        </a>

        <ul className="hidden min-[921px]:flex items-center gap-[0.35rem]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative inline-flex items-center whitespace-nowrap rounded-xl px-[0.85rem] py-2 text-[0.92rem] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-accent-soft text-accent hover:bg-accent/16 hover:text-accent-hover'
                      : 'text-text-muted hover:bg-slate-400/8 hover:text-text-primary'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden min-[921px]:flex items-center gap-3">
          <a
            href={PERSONAL_PROFILE.cvUrl}
            download={PERSONAL_PROFILE.cvFileName}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[0.45rem] rounded-xl border border-border-default bg-white/4 px-[0.95rem] py-2 text-[0.88rem] font-semibold text-text-primary transition-all duration-200 hover:-translate-y-px hover:border-border-accent hover:bg-accent-soft hover:text-accent-hover"
          >
            <Download size={16} aria-hidden="true" />
            <span>CV</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          className="inline-flex min-[921px]:hidden h-[2.6rem] w-[2.6rem] items-center justify-center rounded-xl border border-border-subtle bg-white/4 text-text-primary transition-colors duration-200 hover:border-border-default hover:bg-white/8"
        >
          {isMenuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="fixed inset-x-0 bottom-0 top-[var(--nav-height)] z-[998] bg-slate-950/72 backdrop-blur-[4px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation"
              className="fixed inset-x-0 top-[var(--nav-height)] z-[999] border-b border-border-default bg-bg-secondary px-[var(--container-padding)] pt-5 pb-6 shadow-card-md"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="flex flex-col gap-[0.35rem]">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className={`flex items-center rounded-xl px-4 py-[0.8rem] text-base transition-colors duration-200 ${
                          isActive
                            ? 'bg-accent-soft font-semibold text-accent'
                            : 'font-medium text-text-secondary hover:bg-slate-400/8 hover:text-text-primary'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-border-subtle pt-4">
                <a
                  href={PERSONAL_PROFILE.cvUrl}
                  download={PERSONAL_PROFILE.cvFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-[0.55rem] rounded-xl bg-accent px-5 py-[0.85rem] text-[0.95rem] font-semibold text-text-inverse"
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
