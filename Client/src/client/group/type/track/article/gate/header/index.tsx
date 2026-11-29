import React from 'react';

// Components
import { BackLink, Heading, Layout } from 'design/components';

// Catalog
import { useNames } from 'music-visualiser/client/use-names';

// Context
import { useMusicVisualiserContext } from 'music-visualiser/client/context';
import { useTrackContext } from 'music-visualiser/client/group/type/track/context';

const Header: React.FunctionComponent = () => {
  const { toPath } = useMusicVisualiserContext();
  const { track } = useTrackContext();
  const { title } = useNames(track);

  return (
    <Layout autoFlow='row' gap='none' justifyItems='center'>
      <header>
        <BackLink className='kicl-margin-block-end' to={toPath()} />
        <Heading dense is='h1' lookLike='display'>
          {title}
        </Heading>
      </header>
    </Layout>
  );
};

export { Header };
