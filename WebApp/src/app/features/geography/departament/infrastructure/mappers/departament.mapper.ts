import { Departament } from '../../domain/entities/departament';
import { DepartamentDto } from '../dto/departament.dto';

export class DepartamentMapper {
  static fromDto(dto: DepartamentDto): Departament {
    return new Departament(
      dto.DepartamentId,
      dto.CountryId,
      dto.Name,
      dto.CountryName,
      dto.IsoCode,
      dto.State,
      dto.StateName,
    );
  }

  static toDto(entity: Departament): DepartamentDto {
    return {
      DepartamentId: entity.id,
      CountryId: entity.idCountry,
      Name: entity.name,
      CountryName: entity.countryName,
      IsoCode: entity.isoCode,
      State: entity.state,
      StateName: entity.stateName,
    };
  }
}
