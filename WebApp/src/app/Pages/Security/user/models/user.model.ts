import { CountryRefDto } from '../../../Admin/country/models/country.model';
import { DependencyRefDto } from '../../../Correspondence/dependency/models/dependency.model';
import { RoleRefDto } from '../../role/models/role.model';

export interface UserModel {
  id: number;
  fullName: string;
  lastName: string;
  secondLastName: string;
  userName: string;
  email: string;
  country: CountryRefDto;
  dependency: DependencyRefDto | null;
  role: RoleRefDto | null;
  status: string;
}

export interface UserUpsertRequest {
  fullName: string;
  lastName: string;
  secondLastName?: string | null;
  username: string;
  password?: string;
  email: string;
  countryId?: number | null;
  dependencyId?: number | null;
  status?: number | null;
  expirationDate?: string | null;
}
