import { CountryRefDto } from '../references/country-ref.dto';
import { DependencyRefDto } from '../references/dependency-ref.dto';
import { PositionRefDto } from '../references/position-ref.dto';
import { RoleRefDto } from '../references/role-ref.dto';

export interface UserDto {
  Id: number | null;
  FullName: string;
  LastName: string;
  SecondLastName: string;
  Username: string;
  Email: string;
  AuthSource: string;
  Status: string;
  Country: CountryRefDto;
  Dependency: DependencyRefDto;
  Role: RoleRefDto | null;
  Position: PositionRefDto | null;
}
