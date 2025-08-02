export interface IEventBus {
  publish<T>(event: T): Promise<void>;
  subscribe<T>(eventType: string, handler: (event: T) => void): () => void;
}