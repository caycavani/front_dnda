export class ProcesTypeRef {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string,
    public readonly state: number,
    public readonly stateName: string | null,
    public readonly daysTypes: number,
    public readonly daysTypesName: string | null,
    public readonly hasResponse: boolean,
    public readonly isRegistry: boolean,
    public readonly responseTimeInDays: number,
  ) {}
}
