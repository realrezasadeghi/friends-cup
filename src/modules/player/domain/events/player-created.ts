import { DomainEvent } from '@/src/shared/domain';
import { Player } from '../models';

export class PlayerCreatedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    public player: Player,
  ) {
    super(aggregateId, 'PlayerCreated');
  }
}
