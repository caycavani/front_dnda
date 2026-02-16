import { Injectable, inject } from '@angular/core';
import { CountryListViewModel } from '../view-models/country-list.viewmodel';
import { Country } from '../../domain/entities/country';
import { GetCountriesUseCase } from '../use-cases/get-countries.usecase';
import { GetCountryByIdUseCase } from '../use-cases/get-country-by-id.usecase';
import { CreateCountryUseCase } from '../use-cases/create-country.usecase';
import { UpdateCountryUseCase } from '../use-cases/update-country.usecase';
import { DeleteCountryUseCase } from '../use-cases/delete-country.usecase';

@Injectable({ providedIn: 'root' })
export class CountryFacade {
  private getCountries = inject(GetCountriesUseCase);
  private getById = inject(GetCountryByIdUseCase);
  private create = inject(CreateCountryUseCase);
  private update = inject(UpdateCountryUseCase);
  private delete = inject(DeleteCountryUseCase);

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
