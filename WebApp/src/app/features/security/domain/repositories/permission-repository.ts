import { Page } from 'app/shared/domain/page';
import { Permission } from '../entities/permission';

export abstract class PermissionRepository {
  abstract getAll(page: number, size: number): Promise<Page<Permission>>;
  abstract getById(id: number): Promise<Permission>;
  abstract create(permission: Permission): Promise<Permission>;
  abstract update(permission: Permission): Promise<void>;
  abstract delete(id: number): Promise<void>;
}
