import { DIContainer } from '@/src/shared/infrastructure';
import { createContext } from 'react';

export const DIContext = createContext<DIContainer | null>(null);

interface DIProviderProps {
  container: DIContainer;
  children: React.ReactNode;
}

export const DIProvider: React.FC<DIProviderProps> = ({
  container,
  children,
}) => {
  return <DIContext.Provider value={container}>{children}</DIContext.Provider>;
};
