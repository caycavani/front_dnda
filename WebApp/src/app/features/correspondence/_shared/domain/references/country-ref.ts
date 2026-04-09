export class CountryRef {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly isoCode: string,
    public readonly state: number,
    public readonly stateName: string,
  ) {}
}
