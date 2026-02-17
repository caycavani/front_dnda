import { Role } from '../entities/role';

export abstract class RoleRepository {
  abstract getAll(): Promise<Role[]>;
  abstract getById(id: number): Promise<Role>;
  abstract create(Role: Role): Promise<Role>;
  abstract update(Role: Role): Promise<void>;
  abstract delete(id: number): Promise<void>;
  abstract assignPermissions(roleId: number, permissionIds: number[]): Promise<void>;
}
