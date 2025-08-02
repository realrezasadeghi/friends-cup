import { DIContainer, EventBus } from '@/src/shared/infrastructure';
import { Database } from '@nozbe/watermelondb';

// Domain Services
import {
  HeadToHeadService,
  PlayerStatsCalculator,
  PlayerStatsService,
} from '@/src/modules/player/domain';

import { FixtureGenerator } from '@/src/modules/tournament/domain';

// Repositories
import {
  HeadToHeadRepository,
  PlayerRepository,
  PlayerStatsRepository,
  TournamentMatchResultAdapter,
} from '@/src/modules/player/infrastructure';
import { TournamentRepository } from '@/src/modules/tournament/infrastructure';
import { CreatePlayerUseCase, FindPlayerByIdUseCase, UpdatePlayerStatsUseCase } from '../modules/player/application';
import { CreateTournamentUseCase, UpdateMatchScoreUseCase } from '../modules/tournament/application';

// Use Cases

// Cross-module adapters

export const setupDI = (database: Database): DIContainer => {
  const container = new DIContainer();

  // ============================================
  // Shared Infrastructure
  // ============================================

  container.register('IEventBus', () => new EventBus());
  container.register('Database', () => database);

  // ============================================
  // Player Module
  // ============================================

  // Domain Services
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

  // Repositories
  container.register('IPlayerRepository', () => new PlayerRepository(database));

  container.register(
    'IPlayerStatsRepository',
    () => new PlayerStatsRepository(database),
  );

  container.register(
    'IHeadToHeadRepository',
    () => new HeadToHeadRepository(database),
  );

  // Cross-module Adapters
  container.register(
    'IMatchResultProvider',
    () =>
      new TournamentMatchResultAdapter(
        container.resolve('ITournamentRepository'),
      ),
  );

  // Use Cases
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

  container.register(
    'UpdatePlayerStatsUseCase',
    () =>
      new UpdatePlayerStatsUseCase(
        container.resolve('IPlayerStatsRepository'),
        container.resolve('IHeadToHeadRepository'),
        container.resolve('PlayerStatsService'),
        container.resolve('HeadToHeadService'),
        container.resolve('IMatchResultProvider'),
        container.resolve('IEventBus'),
      ),
  );

  container.register(
    'FindPlayerByIdUseCase',
    () =>
      new FindPlayerByIdUseCase(
        container.resolve('IPlayerRepository'),
        container.resolve('IPlayerStatsRepository'),
        container.resolve('IMatchResultProvider'),
      ),
  );

  // ============================================
  // Tournament Module
  // ============================================

  // Domain Services
  container.register('FixtureGenerator', () => new FixtureGenerator());

  // Repositories
  container.register(
    'ITournamentRepository',
    () => new TournamentRepository(database),
  );

  // Use Cases
  container.register(
    'CreateTournamentUseCase',
    () =>
      new CreateTournamentUseCase(
        container.resolve('ITournamentRepository'),
        container.resolve('FixtureGenerator'),
        container.resolve('IEventBus'),
      ),
  );

  container.register(
    'UpdateMatchScoreUseCase',
    () =>
      new UpdateMatchScoreUseCase(
        container.resolve('ITournamentRepository'),
        container.resolve('IEventBus'),
      ),
  );

  return container;
};