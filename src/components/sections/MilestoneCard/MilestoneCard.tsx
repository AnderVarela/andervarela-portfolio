import { MilestoneIllustration } from '@/components/sections/MilestoneIllustration/MilestoneIllustration';
import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { TagList } from '@/components/ui/TagList/TagList';
import { Text } from '@/components/ui/Text/Text';
import { TextTypes } from '@/components/ui/Text/Text.types';
import type { ExperienceMilestone } from '@/content/experience';

import styles from './MilestoneCard.module.css';

interface MilestoneCardProps {
  milestone: ExperienceMilestone;
}

export function MilestoneCard({ milestone }: MilestoneCardProps) {
  return (
    <article className={styles.card}>
      <MilestoneIllustration milestoneId={milestone.id} />
      <div className={styles.details}>
        <Heading kind={HeadingTypes.Card} level={HeadingLevels.Item} label={milestone.title} />
        <Text kind={TextTypes.P} label={milestone.description} />
        <div className={styles.technologies}>
          <TagList labels={milestone.technologies} />
        </div>
      </div>
    </article>
  );
}
