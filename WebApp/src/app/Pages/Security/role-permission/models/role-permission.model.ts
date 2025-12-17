import { PermissionModel } from '../../permision/models/permission.model';

export interface RolePermissionModel {
  roleId: number;
  roleName: string;
  state: boolean;
  permissions: PermissionModel[];
}

export interface RolePermissionUpsertRequest {
  roleId: number;
  permissionId: number;
  state: boolean;
}
