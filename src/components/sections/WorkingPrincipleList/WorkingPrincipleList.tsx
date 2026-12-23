import { Heading } from '@/components/ui/Heading/Heading';
import { HeadingLevels, HeadingTypes } from '@/components/ui/Heading/Heading.types';
import { Text } from '@/components/ui/Text/Text';
import { TextTones, TextTypes } from '@/components/ui/Text/Text.types';
import { listWorkingPrinciples } from '@/content/profile';
import { useTranslation } from '@/i18n/useTranslation';

import styles from './WorkingPrincipleList.module.css';

export function WorkingPrincipleList() {
  const translation = useTranslation();

  return (
    <div>
      <Heading
        kind={HeadingTypes.Block}
        level={HeadingLevels.Item}
        label={translation.about.principlesTitle}
      />
      <ul className={styles.principles}>
        {listWorkingPrinciples(translation).map((principle) => (
          <li key={principle.title} className={styles.principle}>
            <Text kind={TextTypes.Title} label={principle.title} />
            <Text kind={TextTypes.P} label={principle.description} tone={TextTones.Muted} />
          </li>
        ))}
      </ul>
    </div>
  );
}
