import React from 'react';

// Components
import { BackLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useMusicVisualiserContext } from 'music-visualiser/client/context';

const Back: React.FunctionComponent = () => {
  const { toPath } = useMusicVisualiserContext();
  const { t } = useTranslation('music-visualiser');

  return (
    <BackLink
      className='kicl-margin-block-end'
      label={t('experiment')}
      to={toPath()}
    />
  );
};

export { Back };
