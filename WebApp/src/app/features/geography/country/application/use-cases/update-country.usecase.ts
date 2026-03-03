import { inject, Injectable } from '@angular/core';
import { CountryRepository } from '../../domain/repositories/country.repository';
import { Country } from '../../domain/entities/country';

@Injectable({ providedIn: 'root' })
export class UpdateCountryUseCase {
  private readonly repo = inject(CountryRepository);

  execute(country: Country): Promise<void> {
    return this.repo.update(country);
  }
}
