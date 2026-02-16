import { Municipality } from "../../domain/entities/municipality";
import { MunicipalityDto } from "../dto/municipality.dto";

export class MunicipalityMapper {
  static fromDto(dto: MunicipalityDto): Municipality {
    return new Municipality(
      dto.MunicipalityId,
      dto.DepartamentId,
      dto.Name,
      dto.DepartamentName,
      dto.IsoCode,
      dto.State,
      dto.StateName,
    );
  }

  static toDto(entity: Municipality): MunicipalityDto {
    return {
      MunicipalityId: entity.id,
      DepartamentId: entity.idDepartament,
      Name: entity.name,
      DepartamentName: entity.nameDepartament,
      IsoCode: entity.isoCode,
      State: entity.state,
      StateName: entity.stateName,
    };
  }
}
