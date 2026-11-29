import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { HyperLink, ListItem, Spinner } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useTrackContext } from 'music-visualiser/client/group/type/track/context';

import { useMusicVisualiserContext } from 'music-visualiser/client/context';

const Pause: React.FunctionComponent = () => {
  const { control, track } = useTrackContext();
  const { toPath } = useMusicVisualiserContext();
  const { t } = useTranslation('music-visualiser');

  return (
    <ListItem>
      <HyperLink
        aria-label={t('action', { context: 'pause' })}
        lookLikeButton
        size='small'
        to={toPath(track)}
        variant='secondary'
      >
        {control.loading ? (
          <Spinner position='inline' />
        ) : (
          <Tb.TbPlayerPauseFilled aria-hidden />
        )}
      </HyperLink>
    </ListItem>
  );
};

export { Pause };
