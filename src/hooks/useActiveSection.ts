import { useEffect, useState } from 'react';
import type { SectionId } from '../types/portfolio';

export function useActiveSection(sectionIds: SectionId[]): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionIds[0] ?? 'inicio');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.32;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection(sectionIds[0] ?? 'inicio');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeSection;
}
