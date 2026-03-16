import { ReceptionMediumRef } from '../../domain/references/reception-medium.ref';
import { ReceptionMediumRefDto } from '../dto/reception-medium-ref.dto';

export class ReceptionMediumRefMapper {
  static toDomain(dto: ReceptionMediumRefDto): ReceptionMediumRef {
    return new ReceptionMediumRef(
      dto.ReceptionMediumId,
      dto.Name,
      dto.Description,
      dto.State,
      dto.StateName,
    );
  }
}
