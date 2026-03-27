import { Provider } from '@angular/core';
import { ApplicantSearchRepository } from '../domain/repositories/applicant-search.repository';
import { CorrespondenceCatalogRepository } from '../domain/repositories/correspondence-catalog.repository';
import { CorrespondenceRepository } from '../domain/repositories/correspondence.repository';
import { ApplicantSearchHttpRepository } from '../infrastructure/repositories/applicant-search-http.repository';
import { CorrespondenceCatalogHttpRepository } from '../infrastructure/repositories/correspondence-catalog-http.repository';
import { CorrespondenceHttpRepository } from '../infrastructure/repositories/correspondence-http.repository';
import { CorrespondenceFacade } from './facades/correspondence.facade';
import { CreateCorrespondenceUseCase } from './use-cases/create-correspondence.usecase';
import { DeleteCorrespondenceUseCase } from './use-cases/delete-correspondence.usecase';
import { GetApplicantByIdUseCase } from './use-cases/get-applicant-by-id.usecase';
import { GetCorrespondenceByIdUseCase } from './use-cases/get-correspondence-by-id.usecase';
import { GetCorrespondenceByStatusUseCase } from './use-cases/get-correspondence-by-status.usecase';
import { GetCorrespondenceEditUseCase } from './use-cases/get-correspondence-edit.usecase';
import { GetCorrespondenceCatalogsUseCase } from './use-cases/get-correspondences-catalogs.use-case';
import { GetCorrespondenceCountryUseCase } from './use-cases/get-correspondences-country.use-case';
import { GetCorrespondenceDoucmentTypesUseCase } from './use-cases/get-correspondences-document-type.use-case';
import { GetCorrespondencesUseCase } from './use-cases/get-correspondences.usecase';
import { SearchApplicantUseCase } from './use-cases/search-applicant.usecase';
import { SearchMailboxUseCase } from './use-cases/search-mailbox.usecase';
import { UpdateCorrespondenceUseCase } from './use-cases/update-correspondence.usecase';
import { AreaMailboxViewModel } from './view-models/area-mailbox.viewmodel';
import { CorrespondenceListViewModel } from './view-models/correspondence-list.viewmodel';
import { EntriesStatusViewModel } from './view-models/entries-status.viewmodel';
import { GetCorrespondenceProcessTypesUseCase } from './use-cases/get-correspondence-processType.usecase';

export const ENTRY_PROVIDERS: Provider[] = [
  // Repositorios — solo los de este feature
  { provide: CorrespondenceRepository, useClass: CorrespondenceHttpRepository },
  { provide: CorrespondenceCatalogRepository, useClass: CorrespondenceCatalogHttpRepository },
  { provide: ApplicantSearchRepository, useClass: ApplicantSearchHttpRepository },

  // UseCases
  GetCorrespondencesUseCase,
  CreateCorrespondenceUseCase,
  UpdateCorrespondenceUseCase,
  DeleteCorrespondenceUseCase,
  GetCorrespondenceCatalogsUseCase,
  SearchMailboxUseCase,
  GetCorrespondenceByStatusUseCase,
  GetCorrespondenceByIdUseCase,
  SearchApplicantUseCase,
  GetApplicantByIdUseCase,
  GetCorrespondenceDoucmentTypesUseCase,
  GetCorrespondenceCountryUseCase,
  GetCorrespondenceEditUseCase,
  GetCorrespondenceProcessTypesUseCase,

  // Facade y ViewModel
  CorrespondenceFacade,
  CorrespondenceListViewModel,
  AreaMailboxViewModel,
  EntriesStatusViewModel,
];
