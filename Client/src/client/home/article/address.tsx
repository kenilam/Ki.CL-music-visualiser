import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from 'music-visualiser/client/home/article/context';

/** The address is the player: `/play`, pause and skip as links. */
const Address: React.FunctionComponent = () => {
  const { t } = useTranslation('music-visualiser');

  return (
    <Section title={t('title', { context: 'address' })}>
      <Paragraph>{t('article.address.play')}</Paragraph>
      <Paragraph>{t('article.address.gesture')}</Paragraph>
      <Paragraph>{t('article.address.crossfade')}</Paragraph>
    </Section>
  );
};

export { Address };
