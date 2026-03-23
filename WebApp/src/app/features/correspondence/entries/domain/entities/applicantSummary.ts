export class ApplicantSummary {
  constructor(
    public readonly id: string,
    public readonly documentType: string,
    public readonly documentNumber: string,
    public readonly firstName: string,
    public readonly firstLastName: string,
    public readonly secondLastName: string | null,
  ) {}

  get fullName(): string {
    const parts = [this.firstName, this.firstLastName, this.secondLastName].filter(Boolean);
    return parts.join(' ');
  }
}
