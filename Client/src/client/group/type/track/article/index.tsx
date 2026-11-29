import React from 'react';

// Libraries
import classNames from 'classnames';

// Routes
import { Outlet, useMatch } from 'design/router';

// Components
import { Frame, Layout } from 'design/components';

// Partials
import { Chrome } from './chrome';
import { Gate } from './gate';
import { Picture } from './picture';

// Context
import { useMusicVisualiserContext } from 'music-visualiser/client/context';

// Constants
import { CLASS_NAME as VIEW } from 'music-visualiser/constants';

/** The picture, and over it the gate or, on `/play`, the player. */
const Article: React.FunctionComponent = () => {
  const { playRoute } = useMusicVisualiserContext();
  const isPlay = Boolean(useMatch(playRoute));

  return (
    <Layout autoFlow='row' gap='none'>
      {/* The frame clips the picture and the player to the window. */}
      <Frame>
        <article
          className={classNames(`${VIEW}__track`, 'kicl-position-relative')}
        >
          <Picture />
          {isPlay ? <Chrome /> : <Gate />}
          <Outlet />
        </article>
      </Frame>
    </Layout>
  );
};

export { Article };
