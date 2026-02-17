import { Role } from 'app/features/security/domain/entities/role';
import { RoleDto } from '../dto/role.dto';
import { RoleWithPermissionsDto } from '../dto/role-with-permissions.dto';
import { PermissionMapper } from 'app/features/security/permission/infrastructure/mappers/permission.mapper';

export class RoleMapper {
  static fromDto(dto: RoleDto): Role {
    return new Role(dto.Id, dto.Name, dto.Description, dto.State, []);
  }

  static fromWithPermissionsDto(dto: RoleWithPermissionsDto): Role {
    return new Role(
      dto.RoleId,
      dto.RoleName,
      '',
      dto.State,
      dto.Permissions.map(PermissionMapper.fromDto),
    );
  }

  static toDto(entity: Role): RoleDto {
    return {
      Id: entity.id,
      Name: entity.name,
      Description: entity.description,
      State: entity.active,
    };
  }
}
