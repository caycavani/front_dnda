import { Provider } from '@angular/core';
import { CorrespondenceRepository } from '../domain/repositories/correspondence.repository';
import { CorrespondenceHttpRepository } from '../infrastructure/repositories/correspondence-http.repository';
import { CorrespondenceCatalogRepository } from '../domain/repositories/correspondence-catalog.repository';
import { CorrespondenceCatalogHttpRepository } from '../infrastructure/repositories/correspondence-catalog-http.repository';
import { GetCorrespondencesUseCase } from './use-cases/get-correspondences.usecase';
import { CreateCorrespondenceUseCase } from './use-cases/create-correspondence.usecase';
import { UpdateCorrespondenceUseCase } from './use-cases/update-correspondence.usecase';
import { DeleteCorrespondenceUseCase } from './use-cases/delete-correspondence.usecase';
import { GetCorrespondenceCatalogsUseCase } from './use-cases/get-correspondences-catalogs.use-case';
import { SearchMailboxUseCase } from './use-cases/search-mailbox.usecase';
import { GetCorrespondenceByStatusUseCase } from './use-cases/get-correspondence-by-status.usecase';
import { GetCorrespondenceByIdUseCase } from './use-cases/get-correspondence-by-id.usecase';
import { CorrespondenceFacade } from './facades/correspondence.facade';
import { CorrespondenceListViewModel } from './view-models/correspondence-list.viewmodel';
import { AreaMailboxViewModel } from './view-models/area-mailbox.viewmodel';
import { EntriesStatusViewModel } from './view-models/entries-status.viewmodel';
import { ApplicantSearchRepository } from '../domain/repositories/applicant-search.repository';
import { ApplicantSearchHttpRepository } from '../infrastructure/repositories/applicant-search-http.repository';
import { SearchApplicantUseCase } from './use-cases/search-applicant.usecase';
import { GetApplicantByIdUseCase } from './use-cases/get-applicant-by-id.usecase';
import { StepApplicantViewModel } from './view-models/step-applicant.viewmodel';
import { StepAttachmentsViewModel } from './view-models/step-attachments.viewmodel';
import { StepRequestViewModel } from './view-models/step-request.viewmodel';
import { GetCorrespondenceDoucmentTypesUseCase } from './use-cases/get-correspondences-document-type.use-case';
import { GetCorrespondenceCountryUseCase } from './use-cases/get-correspondences-country.use-case';
import { ApplicantSearchDialogViewModel } from './view-models/applicant-search-dialog.viewmodel';
import { CorrespondenceModalViewModel } from './view-models/correspondence-modal.viewmodel';
import { GetCorrespondenceEditUseCase } from './use-cases/get-correspondence-edit.usecase';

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

  // Facade y ViewModel
  CorrespondenceFacade,
  CorrespondenceListViewModel,
  AreaMailboxViewModel,
  EntriesStatusViewModel,
];
