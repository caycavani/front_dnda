import { Country } from '../../domain/entities/country.entity';
import { CountryRequestDto, CountryResponseDto } from '../dto/country.dto';

export class CountryMapper {
  static fromDto(dto: CountryResponseDto): Country {
    return {
      countryId: dto.CountryId,
      name:      dto.Name,
      isoCode:   dto.IsoCode,
      state:     dto.State,
      stateName: dto.StateName,
    };
  }

  static toRequestDto(data: Omit<Country, 'countryId' | 'stateName'>): CountryRequestDto {
    return {
      name:    data.name,
      isoCode: data.isoCode,
      state:   data.state,
    };
  }

  static toUpdateDto(country: Country): CountryRequestDto {
    return {
      countryId: country.countryId,
      name:      country.name,
      isoCode:   country.isoCode,
      state:     country.state,
    };
  }
}
