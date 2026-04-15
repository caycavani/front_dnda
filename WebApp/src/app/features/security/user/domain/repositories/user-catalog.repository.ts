import { CountryRef } from '../references/country-ref';
import { DependencyRef } from '../references/dependency-ref';
import { PositionRef } from '../references/position-ref';
import { RoleRef } from '../references/role-ref';

export abstract class UserCatalogRepository {
  abstract getCountries(): Promise<CountryRef[]>;

  abstract getDependencies(): Promise<DependencyRef[]>;

  abstract getPositions(): Promise<PositionRef[]>;

  abstract getRoles(): Promise<RoleRef[]>;
}
