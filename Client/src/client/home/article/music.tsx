import React from 'react';

// Catalog
import { ATTRIBUTION, TOTAL } from 'music-visualiser/context';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from 'music-visualiser/client/home/article/context';

/** The music: where the tracks come from, and why they are hosted here. */
const Music: React.FunctionComponent = () => {
  const { t } = useTranslation('music-visualiser');

  return (
    <Section title={t('title', { context: 'music' })}>
      <Paragraph>
        {t('article.music.source', {
          tracks: TOTAL,
          url: ATTRIBUTION.url,
        })}
      </Paragraph>
      <Paragraph>{t('article.music.hosting')}</Paragraph>
      <Paragraph>{t('article.music.others')}</Paragraph>
      <Paragraph>{t('article.music.generated')}</Paragraph>
    </Section>
  );
};

export { Music };
