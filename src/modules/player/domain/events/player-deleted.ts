import { DomainEvent } from '@/src/shared/domain';

export class PlayerDeletedEvent extends DomainEvent {
  constructor(public aggregateId: string) {
    super(aggregateId, 'PlayerDeleted');
  }
}
