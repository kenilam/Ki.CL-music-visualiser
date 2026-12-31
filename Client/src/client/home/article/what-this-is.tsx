import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from 'music-visualiser/client/home/article/context';

/** What this is: the opening section, open on arrival. */
const WhatThisIs: React.FunctionComponent = () => {
  const { t } = useTranslation('music-visualiser');

  return (
    <Section title={t('title', { context: 'what_this_is' })}>
      <Paragraph>{t('article.what_this_is.experiment')}</Paragraph>
      <Paragraph>{t('article.what_this_is.browser')}</Paragraph>
    </Section>
  );
};

export { WhatThisIs };
