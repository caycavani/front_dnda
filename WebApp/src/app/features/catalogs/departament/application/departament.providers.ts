import { Provider } from '@angular/core';
import { CountryRepository } from '../../country/domain/repositories/country.repository';
import { CountryHttpRepository } from '../../country/infrastructure/repositories/country-http.repository';
import { CountryFacade } from '../../country/application/facades/country.facade';
import { GetCountriesUseCase } from '../../country/application/use-cases/get-countries.usecase';
import { DepartamentRepository } from '../domain/repositories/departament.repository';
import { DepartamentHttpRepository } from '../infrastructure/repositories/departament-http.repository';
import { CreateDepartamentUseCase } from './use-cases/create-departament.usecase';
import { DeleteDepartamentUseCase } from './use-cases/delete-departament.usecase';
import { GetDepartamentByIdUseCase } from './use-cases/get-departament-by-id.usecase';
import { GetDepartamentsUseCase } from './use-cases/get-departaments.usecase';
import { UpdateDepartamentUseCase } from './use-cases/update-departament.usecase';
import { DepartamentFacade } from './facades/departament.facade';
import { DepartamentListViewModel } from './view-models/departament-list.viewmodel';

export const DEPARTAMENT_PROVIDERS: Provider[] = [
  // Departament repository + use cases + facade
  { provide: DepartamentRepository, useClass: DepartamentHttpRepository },
  GetDepartamentsUseCase,
  GetDepartamentByIdUseCase,
  CreateDepartamentUseCase,
  UpdateDepartamentUseCase,
  DeleteDepartamentUseCase,
  DepartamentFacade,

  // Country catalog (needed for the country dropdown in the modal)
  { provide: CountryRepository, useClass: CountryHttpRepository },
  GetCountriesUseCase,
  CountryFacade,

  DepartamentListViewModel,
];
