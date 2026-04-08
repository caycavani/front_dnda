import { ProcessTypeRef } from '../../domain/references/procesType-ref';
import {
  ProcessTypeDependencyResponseDto,
  ProcessTypeRefDto,
} from '../dto/process-type-dependency-response.dto';

export class ProcessTypeDependencyResponseMapper {
  
  static processTypeToDomain(dto: ProcessTypeRefDto): ProcessTypeRef {
    return new ProcessTypeRef(dto.ProcessTypeId, dto.Name, dto.Description);
  }

  static processTypeListToDomain(response: ProcessTypeDependencyResponseDto): ProcessTypeRef[] {
    return response.ProcessType.map(ProcessTypeDependencyResponseMapper.processTypeToDomain);
  }
}
