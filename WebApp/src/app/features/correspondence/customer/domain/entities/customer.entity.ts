export class Customer {
  constructor(
    public readonly id: number,
    public readonly fullName: string,
    public readonly username: string,
    public readonly email: string,
    public readonly failedLoginAttempts: number,
    public readonly state: number,
    public readonly stateName: string | null,
  ) {}
}
