import { Provider } from '@angular/core';
import { DepartamentRepository } from '../../departament/domain/repositories/departament.repository';
import { DepartamentHttpRepository } from '../../departament/infrastructure/repositories/departament-http.repository';
import { GetDepartamentsUseCase } from '../../departament/application/use-cases/get-departaments.usecase';
import { DepartamentFacade } from '../../departament/application/facades/departament.facade';
import { MunicipalityRepository } from '../domain/repositories/municipality.repository';
import { MunicipalityHttpRepository } from '../infrastructure/repositories/municipality-http.repository';
import { CreateMunicipalityUseCase } from './use-cases/create-municipality.usecase';
import { DeleteMunicipalityUseCase } from './use-cases/delete-municipality.usecase';
import { GetMunicipalitiesUseCase } from './use-cases/get-municipalities.usecase';
import { GetMunicipalityByIdUseCase } from './use-cases/get-municipality-by-id.usecase';
import { UpdateMunicipalityUseCase } from './use-cases/update-municipality.usecase';
import { MunicipalityFacade } from './facades/municipality.facade';
import { MunicipalityListViewModel } from './view-models/municipality-list.viewmodel';

export const MUNICIPALITY_PROVIDERS: Provider[] = [
  // Municipality repository + use cases + facade
  { provide: MunicipalityRepository, useClass: MunicipalityHttpRepository },
  GetMunicipalitiesUseCase,
  GetMunicipalityByIdUseCase,
  CreateMunicipalityUseCase,
  UpdateMunicipalityUseCase,
  DeleteMunicipalityUseCase,
  MunicipalityFacade,

  // Departament catalog (needed for the departament dropdown in the modal)
  { provide: DepartamentRepository, useClass: DepartamentHttpRepository },
  GetDepartamentsUseCase,
  DepartamentFacade,

  MunicipalityListViewModel,
];
