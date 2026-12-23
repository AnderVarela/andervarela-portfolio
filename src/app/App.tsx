import { CursorCode } from '@/components/effects/CursorCode/CursorCode';
import { PageTexture } from '@/components/layout/PageTexture/PageTexture';
import { SkipLink } from '@/components/layout/SkipLink/SkipLink';
import { MobileMenu } from '@/components/navigation/MobileMenu/MobileMenu';
import { SiteHeader } from '@/components/navigation/SiteHeader/SiteHeader';
import { ProjectDetail } from '@/components/projectDetail/ProjectDetail/ProjectDetail';
import { AboutSection } from '@/components/sections/AboutSection/AboutSection';
import { AwardsSection } from '@/components/sections/AwardsSection/AwardsSection';
import { ContactSection } from '@/components/sections/ContactSection/ContactSection';
import { EducationSection } from '@/components/sections/EducationSection/EducationSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection/ExperienceSection';
import { HeroSection } from '@/components/sections/HeroSection/HeroSection';
import { PageFooter } from '@/components/sections/PageFooter/PageFooter';
import { ProfileStatement } from '@/components/sections/ProfileStatement/ProfileStatement';
import { ProjectsSection } from '@/components/sections/ProjectsSection/ProjectsSection';

import { useIsOverlayOpen, usePageBehaviours } from './App.helper';
import styles from './App.module.css';

const MAIN_CONTENT_ID = 'main';

export function App() {
  usePageBehaviours();
  const isOverlayOpen = useIsOverlayOpen();

  return (
    <div className={styles.app}>
      <div inert={isOverlayOpen}>
        <SkipLink targetId={MAIN_CONTENT_ID} />
        <SiteHeader />
        <PageTexture />
        <CursorCode />
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className={styles.content}>
          <HeroSection />
          <ProfileStatement />
          <AwardsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <AboutSection />
          <ContactSection />
        </main>
        <PageFooter />
      </div>
      <ProjectDetail />
      <MobileMenu />
    </div>
  );
}
