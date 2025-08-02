import { DIContainer, IModuleRegistry } from '@/src/shared/infrastructure';
import { Database } from '@nozbe/watermelondb';
import { CreatePlayerUseCase } from '../../application';
import {
  HeadToHeadService,
  PlayerStatsCalculator,
  PlayerStatsService,
} from '../../domain';
import {
  HeadToHeadRepository,
  PlayerRepository,
  PlayerStatsRepository,
} from '../repositories';

export class PlayerModuleRegistry implements IModuleRegistry {
  constructor(private database: Database) {}

  register(container: DIContainer): void {
    this.registerDomainServices(container);
    this.registerRepositories(container);
    this.registerUseCases(container);
    this.registerEventHandlers(container);
  }

  private registerDomainServices(container: DIContainer): void {
    container.register(
      'PlayerStatsCalculator',
      () => new PlayerStatsCalculator(),
    );

    container.register(
      'PlayerStatsService',
      () => new PlayerStatsService(container.resolve('PlayerStatsCalculator')),
    );

    container.register(
      'HeadToHeadService',
      () => new HeadToHeadService(container.resolve('PlayerStatsCalculator')),
    );
  }

  private registerRepositories(container: DIContainer): void {
    container.register(
      'IPlayerRepository',
      () => new PlayerRepository(this.database),
    );

    container.register(
      'IPlayerStatsRepository',
      () => new PlayerStatsRepository(this.database),
    );

    container.register(
      'IHeadToHeadRepository',
      () => new HeadToHeadRepository(this.database),
    );
  }

  private registerUseCases(container: DIContainer): void {
    container.register(
      'CreatePlayerUseCase',
      () =>
        new CreatePlayerUseCase(
          container.resolve('IPlayerRepository'),
          container.resolve('IPlayerStatsRepository'),
          container.resolve('PlayerStatsService'),
          container.resolve('IEventBus'),
        ),
    );
  }

  private registerEventHandlers(container: DIContainer): void {}
}
