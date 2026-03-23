import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';
import { RepresentativeQualityRefDto } from '../dto/representative-quality-ref.dto';

export class RepresentativeQualityRefMapper {
  static toDomain(dto: RepresentativeQualityRefDto): RepresentativeQualityRef {
    return new RepresentativeQualityRef(
      dto.QualityOfRepresentativeId,
      dto.Name,
      dto.Description,
      dto.State,
      dto.StateName,
    );
  }
}
