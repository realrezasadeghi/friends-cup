export class PlayerAvatarColor {
  private static readonly VALID_COLORS = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#96CEB4',
    '#FECA57',
    '#48C9B0',
    '#5DADE2',
    '#AF7AC5',
    '#F8B500',
    '#58D68D',
    '#E74C3C',
    '#3498DB',
    '#9B59B6',
    '#1ABC9C',
    '#F39C12',
    '#34495E',
    '#16A085',
    '#27AE60',
    '#2980B9',
    '#8E44AD',
  ];

  constructor(private readonly value: string) {
    this.validate();
  }

  private validate(): void {
    if (!PlayerAvatarColor.VALID_COLORS.includes(this.value)) {
      throw new Error('Invalid avatar color');
    }
  }

  static random(): PlayerAvatarColor {
    const randomIndex = Math.floor(
      Math.random() * PlayerAvatarColor.VALID_COLORS.length,
    );
    return new PlayerAvatarColor(PlayerAvatarColor.VALID_COLORS[randomIndex]);
  }

  toString(): string {
    return this.value;
  }

  static get availableColors(): string[] {
    return [...PlayerAvatarColor.VALID_COLORS];
  }
}
