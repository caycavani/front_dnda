export class UserProfile {
  constructor(
    public readonly id: number,
    public readonly username: string,
    public readonly fullName: string,
    public readonly lastName: string,
    public readonly secondLastName: string | null,
    public readonly positionName: string | null,
  ) {}
}
