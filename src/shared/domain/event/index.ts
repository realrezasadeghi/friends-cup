export abstract class DomainEvent<TEventType = string> {
  public readonly occurredAt: Date;
  public readonly aggregateId: string;
  public readonly eventType: TEventType;

  constructor(aggregateId: string, eventType: TEventType) {
    this.occurredAt = new Date();
    this.aggregateId = aggregateId;
    this.eventType = eventType;
  }

  getAggregateId(): string {
    return this.aggregateId;
  }
}
