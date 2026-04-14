import { Injectable, inject } from '@angular/core';
import { CountryRepository } from '../../domain/repositories/country.repository';

@Injectable()
export class DeleteCountryUseCase {
  private readonly repository = inject(CountryRepository);

  async execute(id: number): Promise<void> {
    if (!id) throw new Error('COUNTRY_ID_REQUIRED');
    return this.repository.remove(id);
  }
}
