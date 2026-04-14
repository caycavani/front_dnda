import { Provider } from '@angular/core';
import { CountryRepository } from '../domain/repositories/country.repository';
import { CountryHttpRepository } from '../infrastructure/repositories/country-http.repository';
import { CreateCountryUseCase } from './use-cases/create-country.usecase';
import { DeleteCountryUseCase } from './use-cases/delete-country.usecase';
import { GetCountriesUseCase } from './use-cases/get-countries.usecase';
import { GetCountryByIdUseCase } from './use-cases/get-country-by-id.usecase';
import { UpdateCountryUseCase } from './use-cases/update-country.usecase';
import { CountryFacade } from './facades/country.facade';
import { CountryListViewModel } from './view-models/country-list.viewmodel';

export const COUNTRY_PROVIDERS: Provider[] = [
  { provide: CountryRepository, useClass: CountryHttpRepository },
  GetCountriesUseCase,
  GetCountryByIdUseCase,
  CreateCountryUseCase,
  UpdateCountryUseCase,
  DeleteCountryUseCase,
  CountryFacade,
  CountryListViewModel,
];
