export class PlayerEmail {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  constructor(private readonly value?: string) {
    this.validate();
  }

  private validate(): void {
    if (this.value && !PlayerEmail.EMAIL_REGEX.test(this.value)) {
      throw new Error('Invalid email format');
    }
  }

  toString() {
    return this.value?.toLowerCase();
  }
}
