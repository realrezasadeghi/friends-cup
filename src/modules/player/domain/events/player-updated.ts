import { DomainEvent } from '@/src/shared/domain';
import { Player } from '../models';

export class PlayerUpdatedEvent extends DomainEvent {
  constructor(
    public aggregateId: string,
    public player: Player,
  ) {
    super(aggregateId, 'PlayerUpdated');
  }
}
