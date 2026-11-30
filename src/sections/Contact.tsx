import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { PERSONAL_PROFILE } from '../data/portfolioData';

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

  const inputClass =
    'w-full rounded-xl border border-border-subtle bg-input px-4 py-[0.82rem] text-[0.95rem] text-text-primary placeholder:text-slate-400/50 transition-[border-color,background-color,box-shadow] duration-200 focus:border-accent focus:bg-slate-900/95 focus:shadow-[0_0_0_3px_rgba(45,212,191,0.14)] focus:outline-none';

  return (
    <section
      id="contacto"
      className="border-t border-border-subtle bg-bg-secondary py-[var(--section-padding)]"
    >
      <div className="layout-container">
        <SectionHeader
          eyebrow="Contacto"
          title="Hablemos sobre oportunidades y proyectos"
          subtitle="Estoy abierto a propuestas laborales como Software / Full Stack Developer, prácticas profesionales y colaboraciones técnicas."
        />

        <div className="grid grid-cols-[minmax(0,1fr)] min-[901px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-start gap-[clamp(2rem,5vw,3.75rem)]">
          <motion.div
            className="flex flex-col gap-5"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-[1.35rem] font-bold text-text-primary">Canales directos</h3>
            <p className="text-[0.96rem] leading-[1.7] text-text-muted">
              ¿Tenés una propuesta o proyecto en mente? Podés escribirme directamente por correo,
              conectar conmigo en LinkedIn o revisar mi actividad en GitHub.
            </p>

            <div className="mt-2 flex flex-col gap-[0.85rem]">
              <div className="flex flex-wrap min-[481px]:flex-nowrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface px-[1.15rem] py-4">
                <div className="flex min-w-0 items-center gap-[0.9rem]">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-slate-900/90 text-accent">
                    <Mail size={19} aria-hidden="true" />
                  </div>
                  <div className="flex min-w-0 flex-col gap-[0.1rem]">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.05em] text-text-muted">
                      Correo electrónico
                    </span>
                    <a
                      href={`mailto:${PERSONAL_PROFILE.email}`}
                      className="truncate text-[0.93rem] font-medium text-text-primary transition-colors duration-200 hover:text-accent"
                    >
                      {PERSONAL_PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar dirección de correo electrónico"
                  className="inline-flex shrink-0 items-center gap-[0.35rem] rounded-lg border border-border-subtle bg-white/4 px-3 py-[0.45rem] text-[0.78rem] font-semibold text-text-secondary transition-colors duration-200 hover:border-border-accent hover:bg-accent-soft hover:text-accent"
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
                className="group flex flex-wrap min-[481px]:flex-nowrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface px-[1.15rem] py-4 transition-[border-color,transform,background-color] duration-200 ease-smooth hover:-translate-y-0.5 hover:border-border-accent hover:bg-surface-elevated"
              >
                <div className="flex min-w-0 items-center gap-[0.9rem]">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-slate-900/90 text-accent">
                    <img
                      src="/logos/linkedin.webp"
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-[0.1rem]">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.05em] text-text-muted">
                      LinkedIn
                    </span>
                    <span className="truncate text-[0.93rem] font-medium text-text-primary">
                      {PERSONAL_PROFILE.linkedinHandle}
                    </span>
                  </div>
                </div>
                <ExternalLink
                  size={17}
                  className="shrink-0 text-text-muted transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PERSONAL_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap min-[481px]:flex-nowrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface px-[1.15rem] py-4 transition-[border-color,transform,background-color] duration-200 ease-smooth hover:-translate-y-0.5 hover:border-border-accent hover:bg-surface-elevated"
              >
                <div className="flex min-w-0 items-center gap-[0.9rem]">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-slate-900/90 text-accent">
                    <img
                      src="/logos/git-hub.webp"
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-[0.1rem]">
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.05em] text-text-muted">
                      GitHub
                    </span>
                    <span className="truncate text-[0.93rem] font-medium text-text-primary">
                      {PERSONAL_PROFILE.githubHandle}
                    </span>
                  </div>
                </div>
                <ExternalLink
                  size={17}
                  className="shrink-0 text-text-muted transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          <motion.form
            name="contacto"
            method="POST"
            action={PERSONAL_PROFILE.formSubmitEndpoint}
            className="flex flex-col gap-[1.2rem] rounded-[1.35rem] border border-border-default bg-surface p-[clamp(1.4rem,3vw,2.15rem)] shadow-card-md"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <input type="hidden" name="_subject" value="Nuevo mensaje desde tu Portfolio Web" />
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="flex flex-col gap-[0.45rem]">
              <label htmlFor="nombre" className="text-[0.88rem] font-medium text-text-secondary">
                Nombre completo
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                placeholder="Tu nombre"
                required
                autoComplete="name"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-[0.45rem]">
              <label htmlFor="email" className="text-[0.88rem] font-medium text-text-secondary">
                Correo electrónico
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tucorreo@ejemplo.com"
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-[0.45rem]">
              <label htmlFor="mensaje" className="text-[0.88rem] font-medium text-text-secondary">
                Mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={5}
                placeholder="Contame sobre tu propuesta o consulta..."
                required
                className={`${inputClass} min-h-[7.5rem] resize-y`}
              />
            </div>

            <button
              type="submit"
              className="mt-1 inline-flex w-full items-center justify-center gap-[0.55rem] rounded-xl bg-accent px-6 py-[0.9rem] text-[0.96rem] font-semibold text-text-inverse transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_24px_rgba(45,212,191,0.25)]"
            >
              <span>Enviar Mensaje</span>
              <Send size={17} aria-hidden="true" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
