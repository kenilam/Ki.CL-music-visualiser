import React, { useState } from 'react';

// Routes
import { Navigate, useParams } from 'design/router';

// Catalog
import { draw } from 'music-visualiser/context';

// Constants
import { PARAMS } from 'music-visualiser/constants';

/** The type's index: a track of it, drawn at random. */
const AnyTrack: React.FunctionComponent = () => {
  const { [PARAMS.type]: type } = useParams();
  const [track] = useState(() => {
    return draw({ type });
  });

  return <Navigate to={track.id} replace />;
};

export { AnyTrack };
