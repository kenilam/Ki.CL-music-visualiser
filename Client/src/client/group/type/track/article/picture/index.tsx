import React from 'react';

// Partials
import { Visualiser } from 'music-visualiser/context';
import { PictureProvider } from './context';

const Picture: React.FunctionComponent = () => {
  return (
    <PictureProvider>
      <Visualiser />
    </PictureProvider>
  );
};

export { Picture };
