import { UserStatus } from '../../domain/enums/user-status';
import { CountryRefDto } from '../references/country-ref.dto';
import { DependencyRefDto } from '../references/dependency-ref.dto';
import { RoleRefDto } from '../references/role-ref.dto';

export interface UserDto {
  Id: number | null;
  fullName: string;
  lastName: string;
  secondLastName: string;
  Username: string;
  Email: string;
  Country: CountryRefDto;
  Dependency: DependencyRefDto;
  Role: RoleRefDto | null;
  Status: UserStatus;
}
