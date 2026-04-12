import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Country } from '../../domain/entities/country.entity';
import { CreateCountryUseCase } from '../use-cases/create-country.usecase';
import { DeleteCountryUseCase } from '../use-cases/delete-country.usecase';
import { GetCountriesUseCase } from '../use-cases/get-countries.usecase';
import { GetCountryByIdUseCase } from '../use-cases/get-country-by-id.usecase';
import { UpdateCountryUseCase } from '../use-cases/update-country.usecase';

@Injectable()
export class CountryFacade {
  private readonly getAllUseCase    = inject(GetCountriesUseCase);
  private readonly getByIdUseCase  = inject(GetCountryByIdUseCase);
  private readonly createUseCase   = inject(CreateCountryUseCase);
  private readonly updateUseCase   = inject(UpdateCountryUseCase);
  private readonly deleteUseCase   = inject(DeleteCountryUseCase);

  getAll(page?: number, size?: number): Promise<Page<Country>> {
    return this.getAllUseCase.execute(page, size);
  }

  getById(id: number): Promise<Country> {
    return this.getByIdUseCase.execute(id);
  }

  create(data: Omit<Country, 'countryId' | 'stateName'>): Promise<Country> {
    return this.createUseCase.execute(data);
  }

  update(country: Country): Promise<string> {
    return this.updateUseCase.execute(country);
  }

  remove(id: number): Promise<void> {
    return this.deleteUseCase.execute(id);
  }
}
