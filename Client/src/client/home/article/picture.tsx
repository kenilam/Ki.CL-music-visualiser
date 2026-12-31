import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from 'music-visualiser/client/home/article/context';

// Constants
import { SPECTRUM_BANDS } from 'music-visualiser/features';
import { SCENES } from 'music-visualiser/spec';

/** The picture: the shader, its scenes, and what it reads from the audio. */
const Picture: React.FunctionComponent = () => {
  const { t } = useTranslation('music-visualiser');

  return (
    <Section title={t('title', { context: 'picture' })}>
      <Paragraph>
        {t('article.picture.scenes', { scenes: SCENES.length })}
      </Paragraph>
      <Paragraph>
        {t('article.picture.analyser', { bands: SPECTRUM_BANDS })}
      </Paragraph>
      <Paragraph>{t('article.picture.dwell')}</Paragraph>
      <Paragraph>{t('article.picture.random')}</Paragraph>
      <Paragraph>{t('article.picture.colours')}</Paragraph>
    </Section>
  );
};

export { Picture };
