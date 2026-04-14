import { Page } from 'app/shared/domain/page';
import { Country } from '../entities/country.entity';

export abstract class CountryRepository {
  abstract findAll(page?: number, size?: number): Promise<Page<Country>>;
  abstract findById(id: number): Promise<Country>;
  abstract create(data: Omit<Country, 'countryId' | 'stateName'>): Promise<Country>;
  abstract update(country: Country): Promise<string>;
  abstract remove(id: number): Promise<void>;
}
