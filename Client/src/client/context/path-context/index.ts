import { useCallback } from 'react';

// Routes
import { useLocation, useParams } from 'design/router';

// Catalog
import type { Track } from 'music-visualiser/context';

// Constants
import { PARAMS, PLAY } from 'music-visualiser/constants';

// Links between the unit's own pages build on where the host placed it: what it matched, without the `*` it hands down.
const usePathContext = () => {
  const { pathname } = useLocation();
  const { '*': rest = '' } = useParams();
  const base = pathname
    .slice(0, pathname.length - rest.length)
    .replace(/\/$/, '');

  // Deeper segments are only written when the shallower ones are, so the result is always a page.
  const toPath = useCallback(
    ({
      group,
      type,
      id,
    }: Partial<Pick<Track, 'group' | 'id' | 'type'>> = {}) => {
      const segments = [group, type, id];
      const missing = segments.findIndex((segment) => {
        return !segment;
      });

      return (
        [base, ...segments.slice(0, missing < 0 ? undefined : missing)].join(
          '/'
        ) || '/'
      );
    },
    [base]
  );

  const toPlayPath = useCallback(
    ({ group, type, id }: Pick<Track, 'group' | 'id' | 'type'>) => {
      return [base, group, type, id, PLAY].join('/');
    },
    [base]
  );

  const trackRoute = `${base}/:${PARAMS.group}/:${PARAMS.type}/:${PARAMS.id}`;

  return {
    playRoute: `${trackRoute}/${PLAY}`,
    toPath,
    toPlayPath,
    trackRoute,
  };
};

export { usePathContext };
