export class Official {
  constructor(
    public readonly id: number,
    public readonly fullName: string,
    public readonly position: { id: number; name: string },
  ) {}
}
