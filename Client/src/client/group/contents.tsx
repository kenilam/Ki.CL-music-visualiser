import React from 'react';

// Routes
import { Navigate, Outlet, useParams } from 'design/router';

// Catalog
import { GROUP } from 'music-visualiser/context';

// Constants
import { PARAMS } from 'music-visualiser/constants';

/** `/:group` - there is one station; any other group goes back to the view. */
const Contents: React.FunctionComponent = () => {
  const { [PARAMS.group]: group } = useParams();

  if (group !== GROUP) {
    return <Navigate to='..' replace />;
  }

  return <Outlet />;
};

export { Contents };
