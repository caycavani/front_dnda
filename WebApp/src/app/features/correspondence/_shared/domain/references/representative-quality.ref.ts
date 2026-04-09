export class RepresentativeQualityRef {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string,
    public readonly state: number,
    public readonly stateName: string,
  ) {}
}
