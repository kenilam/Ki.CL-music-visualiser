import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Frame, Layout } from 'design/components';

// Partials
import { Visualiser } from 'music-visualiser/context';
import { More } from './more';
import { Words } from './words';

// Constants
import { CLASS_NAME as HOME } from 'music-visualiser/client/home/constants';

const CLASS_NAME = `${HOME}__banner`;

/**
 * One screen tall, over the picture drawing a scene with nothing playing:
 * the title, a line about it, a link to a random track, and a chevron down
 * to the article.
 */
const Banner: React.FunctionComponent = () => {
  return (
    <Layout
      alignContent='center'
      justifyContent='stretch'
      justifyItems='center'
    >
      <Frame grow>
        <section className={classNames(CLASS_NAME, 'kicl-position-relative')}>
          <Visualiser />
          <Words />
          <More />
        </section>
      </Frame>
    </Layout>
  );
};

export { Banner };
