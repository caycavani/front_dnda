import { PositionRef } from '../../domain/references/position-ref';
import { PositionRefDto } from '../references/position-ref.dto';

export class PositionRefMapper {
  static toDomain(dto: PositionRefDto): PositionRef {
    return new PositionRef(dto.Id, dto.Name ?? '');
  }
}
