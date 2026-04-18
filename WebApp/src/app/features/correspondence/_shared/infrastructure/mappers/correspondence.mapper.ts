import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceDto } from '../dto/correspondence.dto';

export class CorrespondenceMapper {
  static toDomain(dto: CorrespondenceDto): Correspondence {
    return new Correspondence(
      dto.CorrespondenceId,
      dto.RadicationCode,
      dto.StateInDays            ?? '',
      dto.AssignedToId,
      dto.AssignedToIdName       ?? '',
      dto.State,
      dto.StateName              ?? '',
      dto.RemitterId,
      dto.RemitterIdName         ?? '',
      dto.Subject,
      dto.DestinationDependencyId,
      dto.DestinationDependencyIdName ?? '',
      dto.ProcessTypeId,
      dto.ProcessTypeIdName      ?? '',
      new Date(dto.CreatedDate),
    );
  }
}
