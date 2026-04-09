import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceDto } from '../dto/correspondence.dto';

export class CorrespondenceMapper {
  static toDomain(dto: CorrespondenceDto): Correspondence {
    return new Correspondence(
      dto.CorrespondenceId,
      dto.CorrespondenceType,
      dto.CorrespondenceTypeName,
      dto.RemitterId,
      dto.RemitterName,
      dto.DestinationDependencyId,
      dto.DestinationDependencyName,
      dto.ProcessTypeId,
      dto.ProcessTypeName,
      dto.RadicationCode,
      dto.FoliosNumber,
      dto.AnnexesNumber,
      new Date(dto.ExpirationDate),
      dto.Subject,
      dto.Observations,
      dto.HasExtensionDays,
      dto.ExtensionDays,
      dto.State,
      dto.StateName,
      dto.TypeEntryDocument,
      dto.TypeEntryDocumentName,
      dto.StateInDays,
    );
  }
}
