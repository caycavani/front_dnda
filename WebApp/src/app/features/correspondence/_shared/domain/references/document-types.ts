export class DocumentTypeRef {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly description: string,
    public readonly code: string,
    public readonly state: number,
  ) {}
}
