import { useContext } from 'react';
import { DIContext } from '../contexts';

export const useInjection = <T>(token: string): T => {
  const container = useContext(DIContext);
  if (!container) {
    throw new Error('useInjection must be used within DIProvider');
  }
  return container.resolve<T>(token);
};
