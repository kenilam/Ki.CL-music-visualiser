import React from 'react';

// Components
import { ListItem, ShareButton } from 'design/components';

// Context
import { useMusicVisualiserContext } from 'music-visualiser/client/context';
import { useTrackContext } from 'music-visualiser/client/group/type/track/context';

// Hooks
import { useTranslation } from 'design/hooks';
import { useNames } from 'music-visualiser/client/use-names';

const Share: React.FunctionComponent = () => {
  const { toPlayPath } = useMusicVisualiserContext();
  const { track } = useTrackContext();
  const { title } = useNames(track);
  const { t } = useTranslation('music-visualiser');

  return (
    <ListItem>
      <ShareButton
        copiedLabel={t('status', { context: 'copied' })}
        label={t('action', { context: 'share' })}
        size='small'
        title={title}
        value={() => {
          return new URL(toPlayPath(track), window.location.origin).href;
        }}
        variant='secondary'
      />
    </ListItem>
  );
};

export { Share };
