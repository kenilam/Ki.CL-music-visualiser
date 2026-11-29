import React from 'react';

// Components
import { Heading } from 'design/components';

// Catalog
import { useNames } from 'music-visualiser/client/use-names';

// Context
import { useTrackContext } from 'music-visualiser/client/group/type/track/context';

const Title: React.FunctionComponent = () => {
  const { track } = useTrackContext();
  const { title } = useNames(track);

  return (
    <Heading aria-live='polite' dense is='h1'>
      {title}
    </Heading>
  );
};

export { Title };
