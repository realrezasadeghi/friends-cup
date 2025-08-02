type ServiceFactory<T> = (container: DIContainer) => T;

export class DIContainer {
  private services = new Map<string, any>();
  private singletons = new Map<string, any>();
  private factories = new Map<string, ServiceFactory<any>>();

  register<T>(
    token: string,
    factory: ServiceFactory<T>,
    options: { singleton?: boolean } = { singleton: true },
  ): void {
    this.factories.set(token, factory);
    if (!options.singleton) {
      this.services.delete(token);
    }
  }

  resolve<T>(token: string): T {
    if (this.singletons.has(token)) {
      return this.singletons.get(token);
    }

    const factory = this.factories.get(token);
    if (!factory) {
      throw new Error(`Service ${token} is not registered!!`);
    }

    const instance = factory(this);

    if (!this.services.has(token)) {
      this.singletons.set(token, instance);
    }

    return instance;
  }

  reset(): void {
    this.services.clear();
    this.factories.clear();
    this.singletons.clear();
  }
}
