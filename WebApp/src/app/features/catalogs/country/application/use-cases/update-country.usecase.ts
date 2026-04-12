import { Injectable, inject } from '@angular/core';
import { Country } from '../../domain/entities/country.entity';
import { CountryRepository } from '../../domain/repositories/country.repository';

@Injectable()
export class UpdateCountryUseCase {
  private readonly repository = inject(CountryRepository);

  async execute(country: Country): Promise<string> {
    return this.repository.update(country);
  }
}
