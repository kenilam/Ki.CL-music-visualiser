import React from 'react';

// Routes
import { Navigate, Outlet, useParams } from 'design/router';

// Catalog
import { TYPES } from 'music-visualiser/context';

// Constants
import { PARAMS } from 'music-visualiser/constants';

/** `/:type` - an unknown category goes back to the station. */
const Contents: React.FunctionComponent = () => {
  const { [PARAMS.type]: type } = useParams();

  if (!type || !TYPES.includes(type)) {
    return <Navigate to='..' replace />;
  }

  return <Outlet />;
};

export { Contents };
