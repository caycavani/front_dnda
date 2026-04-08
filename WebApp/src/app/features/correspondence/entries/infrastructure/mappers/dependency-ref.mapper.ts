import { DependencyRefDto } from '../dto/dependency-ref.dto';
import { DependencyRef } from '../../domain/references/dependency-ref';

export class DependencyRefMapper {
  static toDomain(dto: DependencyRefDto): DependencyRef {
    return new DependencyRef(dto.DependencyId, dto.Name);
  }
}
