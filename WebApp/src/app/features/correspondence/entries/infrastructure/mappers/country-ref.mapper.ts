import { CountryRef } from '../../domain/references/country-ref';
import { CountryRefDto } from '../dto/country-ref.dto';

export class CountryRefMapper {
  static toDomain(dto: CountryRefDto): CountryRef {
    return new CountryRef(dto.CountryId, dto.Name, dto.IsoCode, dto.State, dto.StateName);
  }
}
