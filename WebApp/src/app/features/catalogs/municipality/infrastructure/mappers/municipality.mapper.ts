import { Municipality } from '../../domain/entities/municipality.entity';
import { MunicipalityRequestDto, MunicipalityResponseDto } from '../dto/municipality.dto';

export class MunicipalityMapper {
  static fromDto(dto: MunicipalityResponseDto): Municipality {
    return {
      municipalityId:  dto.MunicipalityId,
      departamentId:   dto.DepartamentId,
      name:            dto.Name,
      departamentName: dto.DepartamentName,
      isoCode:         dto.IsoCode,
      state:           dto.State,
      stateName:       dto.StateName,
    };
  }

  static toCreateDto(
    data: Omit<Municipality, 'municipalityId' | 'departamentName' | 'stateName'>,
  ): MunicipalityRequestDto {
    return {
      departamentId: data.departamentId,
      name:          data.name,
      isoCode:       data.isoCode,
      state:         data.state,
    };
  }

  static toUpdateDto(m: Municipality): MunicipalityRequestDto {
    return {
      municipalityId: m.municipalityId,
      departamentId:  m.departamentId,
      name:           m.name,
      isoCode:        m.isoCode,
      state:          m.state,
    };
  }
}
