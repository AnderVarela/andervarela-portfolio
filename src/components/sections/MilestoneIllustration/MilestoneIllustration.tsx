import { ComponentsIllustration } from '@/components/sections/ComponentsIllustration/ComponentsIllustration';
import { ContractIllustration } from '@/components/sections/ContractIllustration/ContractIllustration';
import { PipelineIllustration } from '@/components/sections/PipelineIllustration/PipelineIllustration';
import { StoreIllustration } from '@/components/sections/StoreIllustration/StoreIllustration';
import { MilestoneIds, type MilestoneId } from '@/content/experience';

import styles from './MilestoneIllustration.module.css';

const DRAWING_BY_MILESTONE = {
  [MilestoneIds.UiComponents]: ComponentsIllustration,
  [MilestoneIds.GlobalState]: StoreIllustration,
  [MilestoneIds.RepositoryQuality]: PipelineIllustration,
  [MilestoneIds.ApiContracts]: ContractIllustration,
};

interface MilestoneIllustrationProps {
  milestoneId: MilestoneId;
}

/* Lienzo común de los dibujos animados que resumen cada hito. */
export function MilestoneIllustration({ milestoneId }: MilestoneIllustrationProps) {
  const Drawing = DRAWING_BY_MILESTONE[milestoneId];

  return (
    <svg viewBox="0 0 400 220" aria-hidden="true" className={styles.canvas}>
      <Drawing />
    </svg>
  );
}
