import { DependencyRef } from 'app/features/correspondence/_shared/domain/references/dependency-ref';
import { DependencyRefDto } from '../dto/dependency-ref.dto';

export class DependencyRefMapper {
  static toDomain(dto: DependencyRefDto): DependencyRef {
    return new DependencyRef(dto.DependencyId, dto.Name);
  }
}
