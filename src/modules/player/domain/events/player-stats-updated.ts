import { DomainEvent } from '@/src/shared/domain';
import { PlayerStats } from '../models';

export class PlayerStatsUpdatedEvent extends DomainEvent {
  constructor(
    public aggregateId: string,
    public stats: PlayerStats,
  ) {
    super(aggregateId, 'PlayerStatsUpdated');
  }
}
