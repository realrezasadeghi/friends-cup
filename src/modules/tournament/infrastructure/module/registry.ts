import { DIContainer, IModuleRegistry } from '@/src/shared/infrastructure';

export class TournamentRegistry implements IModuleRegistry {
  register(container: DIContainer): void {
    this.registerDomainServices(container)
    this.registerRepositories(container)
    this.registerUseCases(container)
  }

  registerDomainServices(container: DIContainer) {}

  registerRepositories(container: DIContainer) {}

  registerUseCases(container: DIContainer) {}
}
