export class Correspondence {
  constructor(
    public readonly id: number,
    public readonly radicationCode: string,
    public readonly stateInDays: string,
    public readonly assignedToId: number | null,
    public readonly assignedToName: string,
    public readonly state: number,
    public readonly stateName: string,
    public readonly remitterId: number,
    public readonly remitterName: string,
    public readonly subject: string | null,
    public readonly destinationDependencyId: number,
    public readonly destinationDependencyName: string,
    public readonly processTypeId: number,
    public readonly processTypeName: string,
    public readonly createdDate: Date,
  ) {}
}
