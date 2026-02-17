export class Permission {
  constructor(
    public readonly id: number,
    public readonly moduleId: number,
    public readonly module: string,
    public readonly name: string,
    public readonly description: string,
    public readonly path: string,
    public readonly method: string,
    public readonly permitAll: boolean,
  ) {}
}
