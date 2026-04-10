import { Official } from '../../domain/entities/official';
import { OfficialDto } from '../dto/official.dto';

export class OfficialMapper {
  static toDomain(dto: OfficialDto): Official {
    return new Official(
      dto.Id,
      dto.FullName,
      { id: dto.Position.Id, name: dto.Position.Name },
    );
  }
}
