export class UserSummary {
  constructor(
    public readonly id: number,
    public readonly fullName: string,
    public readonly userName: string,
    public readonly email: string,
  ) {}
}
