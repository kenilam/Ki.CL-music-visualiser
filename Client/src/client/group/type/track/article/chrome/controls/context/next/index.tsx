import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { HyperLink, ListItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useMusicVisualiserContext } from 'music-visualiser/client/context';
import { useTrackContext } from 'music-visualiser/client/group/type/track/context';

const Next: React.FunctionComponent = () => {
  const { toPlayPath } = useMusicVisualiserContext();
  const { next, track } = useTrackContext();
  const { t } = useTranslation('music-visualiser');

  return (
    <ListItem>
      <HyperLink
        aria-label={t('action', { context: 'next' })}
        disabled={!next}
        lookLikeButton
        size='small'
        to={toPlayPath(next ?? track)}
        variant='secondary'
      >
        <Tb.TbPlayerSkipForwardFilled aria-hidden />
      </HyperLink>
    </ListItem>
  );
};

export { Next };
