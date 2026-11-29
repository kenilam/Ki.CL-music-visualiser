import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { HyperLink } from 'design/components';

// Catalog
import { useNames } from 'music-visualiser/client/use-names';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useMusicVisualiserContext } from 'music-visualiser/client/context';
import { useTrackContext } from 'music-visualiser/client/group/type/track/context';

const Play: React.FunctionComponent = () => {
  const { toPlayPath } = useMusicVisualiserContext();
  const { track } = useTrackContext();
  const { t } = useTranslation('music-visualiser');
  const { title } = useNames(track);

  return (
    <HyperLink
      aria-label={t('action', { context: 'play', title })}
      className='kicl-margin-block-start-wide'
      lookLikeButton
      size='small'
      to={toPlayPath(track)}
      variant='ghost'
    >
      <Tb.TbPlayerPlayFilled aria-hidden />
    </HyperLink>
  );
};

export { Play };
