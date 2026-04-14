import { Departament } from '../../domain/entities/departament.entity';
import { DepartamentRequestDto, DepartamentResponseDto } from '../dto/departament.dto';

export class DepartamentMapper {
  static fromDto(dto: DepartamentResponseDto): Departament {
    return {
      departamentId: dto.DepartamentId,
      countryId:     dto.CountryId,
      name:          dto.Name,
      countryName:   dto.CountryName,
      isoCode:       dto.IsoCode,
      state:         dto.State,
      stateName:     dto.StateName,
    };
  }

  static toCreateDto(
    data: Omit<Departament, 'departamentId' | 'countryName' | 'stateName'>,
  ): DepartamentRequestDto {
    return {
      countryId: data.countryId,
      name:      data.name,
      isoCode:   data.isoCode,
      state:     data.state,
    };
  }

  static toUpdateDto(dept: Departament): DepartamentRequestDto {
    return {
      departamentId: dept.departamentId,
      countryId:     dept.countryId,
      name:          dept.name,
      isoCode:       dept.isoCode,
      state:         dept.state,
    };
  }
}
