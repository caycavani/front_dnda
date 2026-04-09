export class AttachmentType {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string,
    public readonly processTypeId: number,
    public readonly processTypeName: string,
  ) {}
}
