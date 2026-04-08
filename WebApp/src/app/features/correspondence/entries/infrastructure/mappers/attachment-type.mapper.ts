import { AttachmentType } from '../../domain/entities/attachment-type';
import { AttachmentTypeDto } from '../dto/attachment-type.dto';

export class AttachmentTypeMapper {
  static toDomain(dto: AttachmentTypeDto): AttachmentType {
    return new AttachmentType(
      dto.AttachmentTypeId,
      dto.Name,
      dto.Description,
      dto.ProcessTypeId,
      dto.ProcessTypeName,
    );
  }
}
