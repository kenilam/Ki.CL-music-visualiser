import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Routes
import { Navigate } from 'design/router';

// Hooks
import { useAudioContext } from './audio-context';
import { useStageContext } from './stage-context';

type ContextValue = ReturnType<typeof useAudioContext> &
  ReturnType<typeof useStageContext> & {
    track: NonNullable<ReturnType<typeof useAudioContext>['track']>;
  };

/** The track the URL names and its audio, for the parts over the picture. */
const Context = createContext<ContextValue | null>(null);

/** An id the catalogue does not have goes back to its type, which draws one. */
const TrackProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const audio = useAudioContext();
  const stage = useStageContext();
  const { track } = audio;

  if (!track) {
    return <Navigate to='..' replace />;
  }

  const value = { ...audio, ...stage, track };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useTrackContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error('useTrackContext needs the TrackProvider around it.');
  }

  return context;
};

export { TrackProvider, useTrackContext };
