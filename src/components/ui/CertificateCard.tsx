import { Award, ExternalLink, Maximize2 } from 'lucide-react';
import type { Certificate } from '../../types/portfolio';
import styles from './CertificateCard.module.css';

interface CertificateCardProps {
  certificate: Certificate;
  onPreview: (certificate: Certificate) => void;
}

export function CertificateCard({ certificate, onPreview }: CertificateCardProps) {
  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.imageButton}
        onClick={() => onPreview(certificate)}
        aria-label={`Ampliar imagen del certificado ${certificate.title}`}
      >
        <img
          src={certificate.image}
          alt={certificate.imageAlt}
          loading="lazy"
          decoding="async"
          className={styles.image}
        />
        <span className={styles.previewBadge} aria-hidden="true">
          <Maximize2 size={15} />
          <span>Vista previa</span>
        </span>
      </button>

      <div className={styles.body}>
        <div className={styles.institutionRow}>
          <Award size={15} className={styles.awardIcon} aria-hidden="true" />
          <span className={styles.institution}>{certificate.institution}</span>
        </div>

        <h3 className={styles.title}>{certificate.title}</h3>

        <a
          href={certificate.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.credentialLink}
        >
          <span>Ver Certificado</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
