export class Module {
  constructor(
    public readonly id: number | null,
    public readonly name: string,
    public readonly basePath: string,
  ) {}
}
