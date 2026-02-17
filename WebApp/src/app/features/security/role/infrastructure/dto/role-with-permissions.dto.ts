import { PermissionDto } from 'app/features/security/permission/infrastructure/dto/permission.dto';

export interface RoleWithPermissionsDto {
  RoleId: number;
  RoleName: string;
  State: boolean;
  Permissions: PermissionDto[];
}
