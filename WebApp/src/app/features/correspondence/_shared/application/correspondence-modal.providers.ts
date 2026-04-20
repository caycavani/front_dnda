import { Provider } from '@angular/core';
import { ApplicantSearchRepository } from '../domain/repositories/applicant-search.repository';
import { AttachmentTypeRepository } from '../domain/repositories/attachment-type.repository';
import { CorrespondenceCatalogRepository } from '../domain/repositories/correspondence-catalog.repository';
import { CorrespondenceRepository } from '../domain/repositories/correspondence.repository';
import { ApplicantSearchHttpRepository } from '../infrastructure/repositories/applicant-search-http.repository';
import { AttachmentTypeHttpRepository } from '../infrastructure/repositories/attachment-type-http.repository';
import { BrowserPrintZebraRepository } from '../infrastructure/repositories/browser-print-zebra.repository';
import { CorrespondenceCatalogHttpRepository } from '../infrastructure/repositories/correspondence-catalog-http.repository';
import { CorrespondenceHttpRepository } from '../infrastructure/repositories/correspondence-http.repository';
import { ZebraPrinterRepository } from '../domain/repositories/zebra-printer.repository';
import { CorrespondenceFacade } from 'app/features/correspondence/entries/application/facades/correspondence.facade';
import { CreateCorrespondenceUseCase } from 'app/features/correspondence/entries/application/use-cases/create-correspondence.usecase';
import { DeleteCorrespondenceUseCase } from 'app/features/correspondence/entries/application/use-cases/delete-correspondence.usecase';
import { GetApplicantByIdUseCase } from 'app/features/correspondence/entries/application/use-cases/get-applicant-by-id.usecase';
import { GetCorrespondenceByIdUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondence-by-id.usecase';
import { GetCorrespondenceByStatusUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondence-by-status.usecase';
import { GetCorrespondenceEditUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondence-edit.usecase';
import { GetCorrespondenceProcessTypesUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondence-processType.usecase';
import { GetCorrespondenceCatalogsUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondences-catalogs.use-case';
import { GetCorrespondenceCountryUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondences-country.use-case';
import { GetCorrespondenceDoucmentTypesUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondences-document-type.use-case';
import { GetCorrespondencesUseCase } from 'app/features/correspondence/entries/application/use-cases/get-correspondences.usecase';
import { SearchApplicantUseCase } from 'app/features/correspondence/entries/application/use-cases/search-applicant.usecase';
import { SearchMailboxUseCase } from 'app/features/correspondence/entries/application/use-cases/search-mailbox.usecase';
import { UpdateCorrespondenceUseCase } from 'app/features/correspondence/entries/application/use-cases/update-correspondence.usecase';
import { GetAttachmentTypesByProcessTypeUseCase } from 'app/features/correspondence/entries/application/use-cases/get-attachment-types-by-process-type.usecase';
import { GetZebraPrintersUseCase } from 'app/features/correspondence/entries/application/use-cases/get-zebra-printers.usecase';
import { PrintCorrespondenceStickerUseCase } from 'app/features/correspondence/entries/application/use-cases/print-correspondence-sticker.usecase';

/**
 * Providers required by CorrespondenceModalComponent (create / edit / view modes).
 * Include this array in the providers[] of any Page that opens the correspondence modal.
 * ENTRY_PROVIDERS spreads this array and adds entries-specific page ViewModels on top.
 */
export const CORRESPONDENCE_MODAL_PROVIDERS: Provider[] = [
  // Repositories
  { provide: CorrespondenceRepository,        useClass: CorrespondenceHttpRepository },
  { provide: CorrespondenceCatalogRepository, useClass: CorrespondenceCatalogHttpRepository },
  { provide: ApplicantSearchRepository,       useClass: ApplicantSearchHttpRepository },
  { provide: AttachmentTypeRepository,        useClass: AttachmentTypeHttpRepository },
  { provide: ZebraPrinterRepository,          useClass: BrowserPrintZebraRepository },

  // Use cases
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
  GetAttachmentTypesByProcessTypeUseCase,
  GetZebraPrintersUseCase,
  PrintCorrespondenceStickerUseCase,

  // Facade
  CorrespondenceFacade,
];
