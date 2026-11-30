import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`mb-[clamp(2.5rem,5vw,3.75rem)] flex max-w-[44rem] flex-col gap-3 ${
        align === 'center' ? 'mx-auto items-center text-center' : ''
      }`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/22 bg-accent-soft px-3 py-[0.32rem] font-mono text-[0.8rem] font-medium uppercase tracking-[0.08em] text-accent">
        {eyebrow}
      </span>
      <h2 className="text-[clamp(1.85rem,3.6vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.03em] text-text-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[clamp(0.98rem,1.4vw,1.08rem)] leading-[1.65] text-text-muted">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
