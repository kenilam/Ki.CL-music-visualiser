import React, { useState } from 'react';

// Libraries
import classNames from 'classnames';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { Heading, HyperLink, Layout, Text } from 'design/components';

// Catalog
import { TOTAL, draw } from 'music-visualiser/context';
import { SCENES } from 'music-visualiser/spec';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import {
  Back,
  useMusicVisualiserContext,
} from 'music-visualiser/client/context';

// Constants
import { CLASS_NAME as HOME } from 'music-visualiser/client/home/constants';

const CLASS_NAME = `${HOME}__banner__words`;

/** The page's header: the title, a line about it, and a link to a random track. */
const Words: React.FunctionComponent = () => {
  const [track] = useState(() => {
    return draw();
  });
  const { toPath } = useMusicVisualiserContext();
  const { t } = useTranslation('music-visualiser');

  return (
    <Layout autoFlow='row' gap='narrow' justifyItems='center'>
      <header
        className={classNames(
          CLASS_NAME,
          'kicl-max-inline-size-columns-12',
          'kicl-padding-block-frame',
          'kicl-padding-inline-frame',
          'kicl-position-relative',
          'kicl-text-align-center'
        )}
      >
        <Back />
        <Heading dense is='h1' lookLike='display'>
          {t('experiment')}
        </Heading>
        <Text className='kicl-max-inline-size-columns-8' is='p'>
          {t('summary', {
            scenes: SCENES.length,
            tracks: TOTAL,
          })}
        </Text>
        <HyperLink
          after={<Tb.TbPlayerPlayFilled aria-hidden />}
          className='kicl-margin-block-start-narrow'
          lookLikeButton
          size='small'
          to={toPath(track)}
        >
          {t('action', { context: 'play_random' })}
        </HyperLink>
      </header>
    </Layout>
  );
};

export { Words };
