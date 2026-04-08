import { DocumentTypeRef } from '../../domain/references/document-types';
import { DocumentTypeRefDto } from '../dto/document-type-ref.dto';

export class DocumentTypeRefMapper {
  static toDomain(dto: DocumentTypeRefDto): DocumentTypeRef {
    return new DocumentTypeRef(
      dto.DocumentTypeId,
      dto.Name,
      dto.Description,
      dto.Code,
      dto.State,
    );
  }
}
