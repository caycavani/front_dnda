import { inject, Injectable } from '@angular/core';
import { CorrespondenceCatalogRepository } from '../../domain/repositories/correspondence-catalog.repository';
import { Page } from 'app/shared/domain/page';
import { CountryRef } from '../../domain/references/country-ref';

@Injectable()
export class GetCorrespondenceCountryUseCase {
  private readonly repo = inject(CorrespondenceCatalogRepository);

  async execute(): Promise<Page<CountryRef>> {
    return this.repo.getCountries();
  }
}
