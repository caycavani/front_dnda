export class Municipality {
  constructor(
    public readonly id: number,
    public readonly idDepartament: number,
    public readonly name: string,
    public readonly nameDepartament: string,
    public readonly isoCode: string,
    public readonly state: boolean,
    public readonly stateName: string,
  ) {}
}
