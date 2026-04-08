import { ProcessType } from '../../domain/entities/process-type.entity';
import { ProcessTypeDto } from '../dto/process-type.dto';

export class ProcessTypeMapper {
  static fromDto(dto: ProcessTypeDto): ProcessType {
    return new ProcessType(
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
