import { UserStatus } from '../enums/user-status';
import { CountryRef } from '../references/country-ref';
import { DependencyRef } from '../references/dependency-ref';
import { RoleRef } from '../references/role-ref';

export class User {
  constructor(
    public readonly id: number | null,
    public readonly fullName: string,
    public readonly lastName: string,
    public readonly secondLastName: string,
    public readonly username: string,
    public readonly email: string,
    public readonly country: CountryRef,
    public readonly dependency: DependencyRef,
    public readonly role: RoleRef | null,
    public readonly status: UserStatus,
  ) {}
}
