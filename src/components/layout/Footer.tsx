import { ArrowUp, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-footer pt-12 pb-9">
      <div className="layout-container flex flex-col gap-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-col gap-[0.35rem]">
            <a href="#inicio" className="font-mono text-[1.15rem] font-bold text-text-primary">
              <span className="text-accent">&lt;</span>
              {PERSONAL_PROFILE.brand}
              <span className="text-accent">/&gt;</span>
            </a>
            <p className="text-[0.9rem] text-text-muted">
              {PERSONAL_PROFILE.name} · {PERSONAL_PROFILE.role}
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <ul className="flex flex-wrap gap-5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-[0.9rem] text-text-muted transition-colors duration-200 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#inicio"
            aria-label="Volver al inicio"
            className="inline-flex items-center gap-[0.4rem] rounded-xl border border-border-subtle bg-white/4 px-[0.9rem] py-2 text-[0.85rem] font-medium text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:text-accent"
          >
            <ArrowUp size={16} aria-hidden="true" />
            <span>Inicio</span>
          </a>
        </div>

        <div className="flex flex-col items-start gap-4 border-t border-slate-400/8 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p className="text-[0.85rem] text-text-muted">
            © {currentYear} {PERSONAL_PROFILE.name}. Desarrollado con React, Vite, TypeScript y Tailwind CSS.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${PERSONAL_PROFILE.email}`}
              aria-label={`Enviar correo a ${PERSONAL_PROFILE.email}`}
              className="inline-flex items-center gap-[0.35rem] text-[0.88rem] text-text-muted transition-colors duration-200 hover:text-accent"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Email</span>
            </a>
            <a
              href={PERSONAL_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.35rem] text-[0.88rem] text-text-muted transition-colors duration-200 hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={PERSONAL_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.35rem] text-[0.88rem] text-text-muted transition-colors duration-200 hover:text-accent"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
