import { Country } from '../entities/country';

export abstract class CountryRepository {
  abstract getAll(): Promise<Country[]>;
  abstract getById(id: number): Promise<Country>;
  abstract create(country: Country): Promise<Country>;
  abstract update(country: Country): Promise<void>;
  abstract delete(id: number): Promise<void>;
}
