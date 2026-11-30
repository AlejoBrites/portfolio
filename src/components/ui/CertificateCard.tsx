import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import type { Certificate } from '../../types/portfolio';

interface CertificateCardProps {
  certificate: Certificate;
  onPreview: (certificate: Certificate) => void;
}

export function CertificateCard({ certificate, onPreview }: CertificateCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-[border-color,transform,box-shadow] duration-250 ease-smooth hover:-translate-y-1 hover:border-border-accent hover:shadow-card-md">
      <button
        type="button"
        onClick={() => onPreview(certificate)}
        aria-label={`Ampliar imagen del certificado ${certificate.title}`}
        className="group/cert relative aspect-[16/11] w-full overflow-hidden border-b border-border-subtle bg-[#0b101b]"
      >
        <img
          src={certificate.image}
          alt={certificate.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-450 ease-smooth group-hover:scale-[1.04]"
        />
        <span
          className="absolute right-[0.65rem] bottom-[0.65rem] inline-flex translate-y-1 items-center gap-[0.35rem] rounded-lg border border-border-default bg-[#090d16]/85 px-[0.65rem] py-[0.35rem] text-xs font-medium text-text-primary opacity-0 backdrop-blur-[8px] transition-all duration-200 group-hover/cert:translate-y-0 group-hover/cert:opacity-100 group-focus-visible/cert:translate-y-0 group-focus-visible/cert:opacity-100"
          aria-hidden="true"
        >
          <Maximize2 size={15} />
          <span>Vista previa</span>
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-[0.6rem] px-5 pt-[1.15rem] pb-5">
        <div className="flex items-center gap-[0.4rem]">
          <Award size={15} className="shrink-0 text-accent" aria-hidden="true" />
          <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
            {certificate.institution}
          </span>
        </div>

        <h3 className="flex-1 text-[1.02rem] font-semibold leading-[1.35] text-text-primary">
          {certificate.title}
        </h3>

        <a
          href={certificate.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center justify-between rounded-xl border border-border-subtle bg-white/3 px-[0.9rem] py-[0.62rem] text-[0.85rem] font-semibold text-text-secondary transition-colors duration-200 hover:border-border-accent hover:bg-accent-soft hover:text-accent-hover"
        >
          <span>Ver Certificado</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
