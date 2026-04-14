import { RoleRef } from '../../domain/references/role-ref';
import { RoleRefDto } from '../references/role-ref.dto';

export class RoleRefMapper {
  static toDomain(dto: RoleRefDto): RoleRef {
    return new RoleRef(dto.Id, dto.Name ?? '');
  }
}
