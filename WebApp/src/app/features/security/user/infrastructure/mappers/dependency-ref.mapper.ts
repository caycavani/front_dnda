import { DependencyRef } from '../../domain/references/dependency-ref';
import { DependencyRefDto } from '../references/dependency-ref.dto';

export class DependencyRefMapper {
  static toDomain(dto: DependencyRefDto): DependencyRef {
    return new DependencyRef(dto.DependencyId, dto.Name ?? '');
  }
}
