import { DIContainer } from './container';

export interface IModuleRegistry {
  register(container: DIContainer): void;
}
