import { Page } from 'app/shared/domain/page';
import { Role } from '../entities/role';

export abstract class RoleRepository {
  abstract getRoles(page: number, size: number): Promise<Page<Role>>;

  abstract getRole(id: number): Promise<Role>;

  abstract createRole(role: Role): Promise<Role>;

  abstract updateRole(role: Role): Promise<void>;

  abstract deleteRole(id: number): Promise<void>;

  abstract updatePermissions(roleId: number, permissionIds: number[]): Promise<void>;
}
