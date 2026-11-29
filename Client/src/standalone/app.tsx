import React from 'react';

// API
import { Provider } from 'api/client';

// Routes
import { Route, Router } from 'design/router';

// Hooks
import { useResponsive } from 'design/hooks';

// Experiment
import { MusicVisualiser } from 'music-visualiser/client';

import { Header } from './header';
import { Session } from './session';

const Standalone: React.FunctionComponent = () => {
  useResponsive();

  return (
    <Session>
      <Provider>
        <Header />
        <Router>
          <Route path='/*' element={<MusicVisualiser />} />
        </Router>
      </Provider>
    </Session>
  );
};

export { Standalone };
