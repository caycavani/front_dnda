export class PhysicalDocument {
  constructor(
    public readonly type: string,
    public readonly quantity: number,
    public readonly description: string,
  ) {}

  get summary(): string {
    return `${this.quantity} ${this.type} - ${this.description}`;
  }
}
