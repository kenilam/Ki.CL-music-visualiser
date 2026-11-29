import React from 'react';

// Components
import { Details, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

/** What this is: the opening section, open on arrival. */
const WhatThisIs: React.FunctionComponent = () => {
  const { t } = useTranslation('music-visualiser');

  return (
    <Details
      heading='h3'
      open
      summary={t('title', { context: 'what_this_is' })}
    >
      <Text is='p'>{t('article.what_this_is.experiment')}</Text>
      <Text is='p'>{t('article.what_this_is.browser')}</Text>
    </Details>
  );
};

export { WhatThisIs };
