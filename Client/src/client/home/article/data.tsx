import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from 'music-visualiser/client/home/article/context';

/** Where the data comes from: a catalogue compiled into the page. */
const Data: React.FunctionComponent = () => {
  const { t } = useTranslation('music-visualiser');

  return (
    <Section title={t('title', { context: 'data' })}>
      <Paragraph>{t('article.data.route')}</Paragraph>
      <Paragraph>{t('article.data.graphql')}</Paragraph>
    </Section>
  );
};

export { Data };
