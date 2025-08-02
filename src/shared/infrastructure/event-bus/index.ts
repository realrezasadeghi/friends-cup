import { IEventBus } from '../../application/interfaces/event-bus';

export class EventBus implements IEventBus {
  private handlers: Map<string, ((event: any) => void)[]> = new Map();

  async publish<T>(event: T): Promise<void> {
    const eventType = (event as any).eventType || event?.constructor?.name;
    const eventHandlers = this.handlers.get(eventType) || [];

    // Execute handlers asynchronously
    await Promise.all(
      eventHandlers.map((handler) =>
        Promise.resolve(handler(event)).catch((err) =>
          console.error(`Error in event handler for ${eventType}:`, err),
        ),
      ),
    );
  }

  subscribe<T>(eventType: string, handler: (event: T) => void): () => void {
    const handlers = this.handlers.get(eventType) || [];
    handlers.push(handler);
    this.handlers.set(eventType, handlers);

    // Return unsubscribe function
    return () => {
      const currentHandlers = this.handlers.get(eventType) || [];
      const index = currentHandlers.indexOf(handler);
      if (index > -1) {
        currentHandlers.splice(index, 1);
      }
    };
  }
}
