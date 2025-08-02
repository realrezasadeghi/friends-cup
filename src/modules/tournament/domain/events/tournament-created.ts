import { DomainEvent } from '@/src/shared/domain';

export class TournamentCreatedEvent extends DomainEvent {
  constructor(aggregateId: string) {
    super(aggregateId, 'TournamentCreated');
  }
}
