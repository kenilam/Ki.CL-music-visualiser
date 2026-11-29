import React from 'react';

// Components
import { Text } from 'design/components';

// Catalog
import { useNames } from 'music-visualiser/client/use-names';

// Context
import { useTrackContext } from 'music-visualiser/client/group/type/track/context';

const Category: React.FunctionComponent = () => {
  const { track } = useTrackContext();
  const { category } = useNames(track);

  return (
    <Text is='p' dense variant='secondary'>
      {category}
    </Text>
  );
};

export { Category };
