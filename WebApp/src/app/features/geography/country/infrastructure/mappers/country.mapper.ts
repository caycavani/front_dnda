import { Country } from '../../domain/entities/country';
import { CountryDto } from '../dto/country.dto';

export class CountryMapper {
  static fromDto(dto: CountryDto): Country {
    return new Country(dto.CountryId, dto.Name, dto.IsoCode, dto.State, dto.StateName);
  }

  static toDto(entity: Country): CountryDto {
    return {
      CountryId: entity.id,
      Name: entity.name,
      IsoCode: entity.isoCode,
      State: entity.state,
      StateName: entity.stateName,
    };
  }
}
