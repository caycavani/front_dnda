import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Country } from '../../domain/entities/country.entity';
import { CountryRepository } from '../../domain/repositories/country.repository';

@Injectable()
export class GetCountriesUseCase {
  private readonly repository = inject(CountryRepository);

  async execute(page = 0, size = 10): Promise<Page<Country>> {
    return this.repository.findAll(page, size);
  }
}
