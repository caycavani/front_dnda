import { Role } from '../../domain/entities/role';
import { RoleWithPermissionsDto } from '../dto/role-with-permissions.dto';
import { RoleDto } from '../dto/role.dto';

export class RoleMapper {
  static fromRoleDto(dto: RoleDto): Role {
    return new Role(dto.Id, dto.Name, dto.Description, dto.State, []);
  }

  static fromRoleWithPermissionsDto(dto: RoleWithPermissionsDto): Role {
    return new Role(
      dto.RoleId,
      dto.RoleName,
      dto.State,
      dto.Permissions.map(PermissionMapper.fromDto),
    );
  }

  static toDto(entity: Role): RoleDto {
    return {
      Id: entity.id,
      Name: entity.name,
      Description: '', // depende del caso de uso
      State: entity.active,
    };
  }
}
