export class Dependency {
  constructor(
    public readonly id: number | null,
    public readonly name: string,
    public readonly code: string,
  ) {}
}
