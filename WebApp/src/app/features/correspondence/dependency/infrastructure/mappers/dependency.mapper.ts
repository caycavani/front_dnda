import { Dependency } from '../../domain/entities/dependency.entity';
import { DependencyUpsertDto } from '../dto/dependency-upsert.dto';
import { DependencyDto } from '../dto/dependency.dto';

export class DependencyMapper {
  static fromDto(dto: DependencyDto): Dependency {
    return new Dependency(dto.DependencyId, dto.Name, dto.Code);
  }

  static toDto(entity: Dependency): DependencyUpsertDto {
    return {
      Name: entity.name,
      Code: entity.code,
    };
  }
}
