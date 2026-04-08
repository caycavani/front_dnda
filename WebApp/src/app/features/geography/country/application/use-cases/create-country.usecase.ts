import { inject, Injectable } from '@angular/core';
import { CountryRepository } from '../../domain/repositories/country.repository';
import { Country } from '../../domain/entities/country';

@Injectable({ providedIn: 'root' })
export class CreateCountryUseCase {
  private readonly repo = inject(CountryRepository);

  execute(country: Country): Promise<Country> {
    return this.repo.create(country);
  }
}
