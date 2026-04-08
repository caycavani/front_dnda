import { inject, Injectable } from '@angular/core';
import { CountryRepository } from '../../domain/repositories/country.repository';
import { Country } from '../../domain/entities/country';

@Injectable({ providedIn: 'root' })
export class GetCountryByIdUseCase {
  private readonly repo = inject(CountryRepository);

  execute(id: number): Promise<Country> {
    return this.repo.getById(id);
  }
}
