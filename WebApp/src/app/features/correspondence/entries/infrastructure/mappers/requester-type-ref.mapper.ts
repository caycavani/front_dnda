import { RequesterTypeRef } from '../../domain/references/requester-type.ref';
import { RequesterTypeRefDto } from '../dto/requester-type-ref.dto';

export class RequesterTypeRefMapper {
  static toDomain(dto: RequesterTypeRefDto): RequesterTypeRef {
    return new RequesterTypeRef(
      dto.PersonTypeId,
      dto.Name,
      dto.Description,
      dto.State,
      dto.StateName,
    );
  }
}
