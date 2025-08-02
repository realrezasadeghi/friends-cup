export class PlayerName {
  private static readonly MIN_LENGTH = 2;
  private static readonly MAX_LENGTH = 50;

  constructor(private readonly value: string) {
    this.validate();
  }

  private validate(): void {
    const trimmed = this.value.trim();
    
    if (trimmed.length < PlayerName.MIN_LENGTH) {
      throw new Error(`Player name must be at least ${PlayerName.MIN_LENGTH} characters`);
    }
    
    if (trimmed.length > PlayerName.MAX_LENGTH) {
      throw new Error(`Player name cannot exceed ${PlayerName.MAX_LENGTH} characters`);
    }
  }

  toString(): string {
    return this.value.trim();
  }
}
