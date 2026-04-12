import { Injectable, inject } from '@angular/core';
import { Country } from '../../domain/entities/country.entity';
import { CountryRepository } from '../../domain/repositories/country.repository';

@Injectable()
export class CreateCountryUseCase {
  private readonly repository = inject(CountryRepository);

  async execute(data: Omit<Country, 'countryId' | 'stateName'>): Promise<Country> {
    return this.repository.create(data);
  }
}
