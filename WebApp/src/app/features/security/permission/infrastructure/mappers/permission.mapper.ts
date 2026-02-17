import { Permission } from 'app/features/security/domain/entities/permission';
import { PermissionDto } from '../dto/permission.dto';

export class PermissionMapper {
  static fromDto(dto: PermissionDto): Permission {
    return new Permission(
      dto.Id,
      dto.ModuleId,
      dto.Module,
      dto.PermissionName,
      dto.PermissionDescription,
      dto.Path,
      dto.HttpMethod,
      dto.PermitAll,
    );
  }

  static toDto(entity: Permission): PermissionDto {
    return {
      Id: entity.id,
      ModuleId: entity.moduleId,
      Module: entity.module,
      PermissionName: entity.name,
      PermissionDescription: entity.description,
      Path: entity.path,
      HttpMethod: entity.method,
      PermitAll: entity.permitAll,
    };
  }
}
