import React, {
  createContext,
  useContext,
  type PropsWithChildren,
} from 'react';

// Hooks
import { usePathContext } from './path-context';

type ContextValue = ReturnType<typeof usePathContext>;

const Context = createContext<ContextValue | null>(null);

const MusicVisualiserProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const path = usePathContext();

  const value = { ...path };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};

const useMusicVisualiserContext = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error(
      'useMusicVisualiserContext needs the MusicVisualiserProvider around it.'
    );
  }

  return context;
};

export { Back } from './back';
export { MusicVisualiserProvider, useMusicVisualiserContext };
