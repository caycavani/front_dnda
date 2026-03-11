import { Provider } from '@angular/core';
import { CorrespondenceRepository } from './domain/repositories/correspondence.repository';
import { CorrespondenceHttpRepository } from './infrastructure/repositories/correspondence-http.repository';
import { CorrespondenceCatalogRepository } from './domain/repositories/correspondence-catalog.repository';
import { CorrespondenceCatalogHttpRepository } from './infrastructure/repositories/correspondence-catalog-http.repository';
import { GetCorrespondencesUseCase } from './application/use-cases/get-correspondences.usecase';
import { CreateCorrespondenceUseCase } from './application/use-cases/create-correspondence.usecase';
import { UpdateCorrespondenceUseCase } from './application/use-cases/update-correspondence.usecase';
import { DeleteCorrespondenceUseCase } from './application/use-cases/delete-correspondence.usecase';
import { GetCorrespondenceCatalogsUseCase } from './application/use-cases/get-correspondences-catalogs.use-case';
import { SearchMailboxUseCase } from './application/use-cases/search-mailbox.usecase';
import { GetCorrespondenceByStatusUseCase } from './application/use-cases/get-correspondence-by-status.usecase';
import { CorrespondenceFacade } from './application/facades/correspondence.facade';
import { CorrespondenceListViewModel } from './application/view-models/correspondence-list.viewmodel';
import { CorrespondenceFormViewModel } from './application/view-models/correspondence-form.viewmodel';
import { AreaMailboxViewModel } from './application/view-models/area-mailbox.viewmodel';
import { EntriesStatusViewModel } from './application/view-models/entries-status.viewmodel';
import { GetCorrespondenceByIdUseCase } from './application/use-cases/get-correspondence-by-id.usecase';

export const ENTRY_PROVIDERS: Provider[] = [
  // Repositorios — solo los de este feature
  { provide: CorrespondenceRepository, useClass: CorrespondenceHttpRepository },
  { provide: CorrespondenceCatalogRepository, useClass: CorrespondenceCatalogHttpRepository },

  // UseCases
  GetCorrespondencesUseCase,
  CreateCorrespondenceUseCase,
  UpdateCorrespondenceUseCase,
  DeleteCorrespondenceUseCase,
  GetCorrespondenceCatalogsUseCase,
  SearchMailboxUseCase,
  GetCorrespondenceByStatusUseCase,
  GetCorrespondenceByIdUseCase,

  // Facade y ViewModel
  CorrespondenceFacade,
  CorrespondenceListViewModel,
  CorrespondenceFormViewModel,
  AreaMailboxViewModel,
  EntriesStatusViewModel,
];
