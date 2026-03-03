import { Injectable, inject } from '@angular/core';
import { Country } from '../../domain/entities/country';
import { GetCountriesUseCase } from '../use-cases/get-countries.usecase';
import { GetCountryByIdUseCase } from '../use-cases/get-country-by-id.usecase';
import { CreateCountryUseCase } from '../use-cases/create-country.usecase';
import { UpdateCountryUseCase } from '../use-cases/update-country.usecase';
import { DeleteCountryUseCase } from '../use-cases/delete-country.usecase';

@Injectable({ providedIn: 'root' })
export class CountryFacade {
  private readonly getCountries = inject(GetCountriesUseCase);
  private readonly getById = inject(GetCountryByIdUseCase);
  private readonly create = inject(CreateCountryUseCase);
  private readonly update = inject(UpdateCountryUseCase);
  private readonly delete = inject(DeleteCountryUseCase);

  getCountriesList(): Promise<Country[]> {
    return this.getCountries.execute();
  }

  getCountry(id: number): Promise<Country> {
    return this.getById.execute(id);
  }

  createCountry(country: Country): Promise<Country> {
    return this.create.execute(country);
  }

  updateCountry(country: Country): Promise<void> {
    return this.update.execute(country);
  }

  deleteCountry(id: number): Promise<void> {
    return this.delete.execute(id);
  }
}
