import { Module } from '../../domain/entities/module';
import { CreateModuleDto } from '../dto/module-create.dto';
import { ModuleDto } from '../dto/module.dto';

export class ModuleMapper {
  static fromDto(dto: ModuleDto): Module {
    return new Module(dto.Id, dto.Name, dto.BasePath);
  }

  static toCreateDto(entity: Module): CreateModuleDto {
    return {
      Name: entity.name,
      BasePath: entity.basePath,
    };
  }
}
