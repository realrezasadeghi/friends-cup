export class PlayerPhoneNumber {
  private static readonly PHONE_REGEX = /^[\d\s\-\+\(\)]+$/;

  constructor(private readonly value?: string) {
    this.validate();
  }

  private validate(): void {
    if (this.value && !PlayerPhoneNumber.PHONE_REGEX.test(this.value)) {
      throw new Error('Invalid phone number format');
    }
  }

  toString() {
    return this.value?.replace(/\s/g, '');
  }
}
