import { ProcesTypeRef } from '../../domain/references/procesType-ref';
import { ProcesTypeRefDto } from '../dto/proces-type-ref.dto';

export class ProcesTypeRefMapper {
  static toDomain(dto: ProcesTypeRefDto): ProcesTypeRef {
    return new ProcesTypeRef(
      dto.ProcessTypeId,
      dto.Name,
      dto.Description,
      dto.State,
      dto.StateName,
      dto.DaysTypes,
      dto.DaysTypesName,
      dto.HasResponse,
      dto.IsRegistry,
      dto.ResponseTimeInDays,
    );
  }
}
