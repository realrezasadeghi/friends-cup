import { EventBus } from '../event-bus';
import { DIContainer } from './container';
import { IModuleRegistry } from './module-registry';

export class ModularContainer extends DIContainer {
  private modules: IModuleRegistry[] = [];

  addModule(module: IModuleRegistry): ModularContainer {
    this.modules.push(module);
    return this;
  }

  initialize(): ModularContainer {
    // Register shared services first
    this.registerSharedServices();

    // Then register each module
    this.modules.forEach((module) => module.register(this));

    return this;
  }

  private registerSharedServices(): void {
    this.register('EventBus', () => new EventBus());
  }
}
