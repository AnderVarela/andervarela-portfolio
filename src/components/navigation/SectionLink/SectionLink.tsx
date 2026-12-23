import type { SectionDefinition } from '@/content/sections';
import { useTranslation } from '@/i18n/useTranslation';
import { buildSectionHash } from '@/scroll/locationHash.helper';
import { createSectionLinkHandler } from '@/scroll/sectionNavigation';
import { useScrollStore } from '@/stores/useScrollStore';

interface SectionLinkProps {
  section: SectionDefinition;
  className?: string;
  onNavigate?: () => void;
}

export function SectionLink({ section, className, onNavigate }: SectionLinkProps) {
  const translation = useTranslation();
  const isActive = useScrollStore((state) => state.activeSectionId === section.id);

  return (
    <a
      href={buildSectionHash(section.id)}
      aria-current={isActive ? 'true' : undefined}
      className={className}
      onClick={createSectionLinkHandler(section.id, onNavigate)}
    >
      {translation.sections[section.nameKey]}
    </a>
  );
}
