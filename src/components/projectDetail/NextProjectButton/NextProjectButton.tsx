import { Icon } from '@/components/ui/Icon/Icon';
import { IconNames, IconSizes } from '@/components/ui/Icon/Icon.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { useTranslation } from '@/i18n/useTranslation';
import { useProjectDetailStore } from '@/stores/useProjectDetailStore';

import styles from './NextProjectButton.module.css';

interface NextProjectButtonProps {
  projectName: string;
}

export function NextProjectButton({ projectName }: NextProjectButtonProps) {
  const translation = useTranslation();
  const showAdjacentProject = useProjectDetailStore((state) => state.showAdjacentProject);

  return (
    <button type="button" className={styles.button} onClick={() => showAdjacentProject(1)}>
      <span className={styles.label}>
        <Text
          kind={TextTypes.Code}
          label={translation.projectDetail.nextProject}
          tone={TextTones.Muted}
          isInline
        />
      </span>{' '}
      <span className={styles.name}>{projectName}</span>
      <Icon name={IconNames.ArrowRight} size={IconSizes.Fluid} />
    </button>
  );
}
