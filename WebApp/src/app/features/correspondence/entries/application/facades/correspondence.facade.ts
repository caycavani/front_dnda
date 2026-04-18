import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { CorrespondenceDetail } from '../../domain/entities/correspondence-detail';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CountryRef } from '../../domain/references/country-ref';
import { DocumentTypeRef } from '../../domain/references/document-types';
import { ApplicantSearchQuery } from '../../domain/repositories/applicant-search.repository';
import { UpsertCorrespondenceCommand } from '../commands/upsert-correspondence.command';
import { CreateCorrespondenceUseCase } from '../use-cases/create-correspondence.usecase';
import { DeleteCorrespondenceUseCase } from '../use-cases/delete-correspondence.usecase';
import { GetApplicantByIdUseCase } from '../use-cases/get-applicant-by-id.usecase';
import { GetCorrespondenceByIdUseCase } from '../use-cases/get-correspondence-by-id.usecase';
import { GetCorrespondenceByStatusUseCase } from '../use-cases/get-correspondence-by-status.usecase';
import { GetCorrespondenceEditUseCase } from '../use-cases/get-correspondence-edit.usecase';
import { GetCorrespondenceProcessTypesUseCase } from '../use-cases/get-correspondence-processType.usecase';
import { GetCorrespondenceCatalogsUseCase } from '../use-cases/get-correspondences-catalogs.use-case';
import { GetCorrespondenceCountryUseCase } from '../use-cases/get-correspondences-country.use-case';
import { GetCorrespondenceDoucmentTypesUseCase } from '../use-cases/get-correspondences-document-type.use-case';
import { GetCorrespondencesUseCase } from '../use-cases/get-correspondences.usecase';
import { SearchApplicantUseCase } from '../use-cases/search-applicant.usecase';
import { SearchMailboxUseCase } from '../use-cases/search-mailbox.usecase';
import { UpdateCorrespondenceUseCase } from '../use-cases/update-correspondence.usecase';
import { ProcessTypeRef } from '../../domain/references/procesType-ref';
import { GetAttachmentTypesByProcessTypeUseCase } from '../use-cases/get-attachment-types-by-process-type.usecase';
import { AttachmentType } from '../../domain/entities/attachment-type';
import { GetZebraPrintersUseCase } from '../use-cases/get-zebra-printers.usecase';
import { PrintCorrespondenceStickerUseCase } from '../use-cases/print-correspondence-sticker.usecase';
import { ZebraDevice } from '../../domain/repositories/zebra-printer.repository';

@Injectable()
export class CorrespondenceFacade {
  private readonly getAllUseCase = inject(GetCorrespondencesUseCase);
  private readonly createUseCase = inject(CreateCorrespondenceUseCase);
  private readonly updateUseCase = inject(UpdateCorrespondenceUseCase);
  private readonly deleteUseCase = inject(DeleteCorrespondenceUseCase);
  private readonly getCorrespondenceCatalogsUseCase = inject(GetCorrespondenceCatalogsUseCase);
  private readonly searchMailboxUseCase = inject(SearchMailboxUseCase);
  private readonly getByStatusUseCase = inject(GetCorrespondenceByStatusUseCase);
  private readonly getByIdUseCase = inject(GetCorrespondenceByIdUseCase);
  private readonly searchApplicant = inject(SearchApplicantUseCase);
  private readonly getCorrespondenceCountriesUseCase = inject(GetCorrespondenceCountryUseCase);
  private readonly getApplicantById = inject(GetApplicantByIdUseCase);
  private readonly getCorrespondenceProcessTypes = inject(GetCorrespondenceProcessTypesUseCase);
  private readonly getCorrespondenceEdit = inject(GetCorrespondenceEditUseCase);
  private readonly getAttachmentTypesByProcessTypeUseCase = inject(
    GetAttachmentTypesByProcessTypeUseCase,
  );
  private readonly printCorrespondenceStickerUseCase = inject(PrintCorrespondenceStickerUseCase);
  private readonly getZebraPrintersUseCase = inject(GetZebraPrintersUseCase);
  private readonly getCorrespondenceDoucmentTypesUseCase = inject(
    GetCorrespondenceDoucmentTypesUseCase,
  );

  async getAttachmentTypesByProcessType(processTypeId: number): Promise<AttachmentType[]> {
    return this.getAttachmentTypesByProcessTypeUseCase.execute(processTypeId);
  }

  async getCorrespondenceProcessType(idDepedency: number): Promise<ProcessTypeRef[]> {
    return this.getCorrespondenceProcessTypes.execute(idDepedency);
  }

  async getCorrespondencesEdit(id: number): Promise<CorrespondenceDetail> {
    return this.getCorrespondenceEdit.execute(id);
  }

  async getCorrespondenceCountryUseCase(): Promise<Page<CountryRef>> {
    return this.getCorrespondenceCountriesUseCase.execute();
  }

  async getCorrespondenceDoucmentTypes(): Promise<Page<DocumentTypeRef>> {
    return this.getCorrespondenceDoucmentTypesUseCase.execute();
  }

  async getAll(page?: number | null, size?: number | null): Promise<Page<Correspondence> | null> {
    return await this.getAllUseCase.execute(page, size);
  }

  async getById(id: number): Promise<Correspondence> {
    return this.getByIdUseCase.execute(id);
  }

  async getByStatus(status: number): Promise<Correspondence[]> {
    return this.getByStatusUseCase.execute(status);
  }

  async create(command: UpsertCorrespondenceCommand): Promise<Correspondence> {
    return await this.createUseCase.execute(command);
  }

  async createCorrespondenceEntry(request: CorrespondenceRequest): Promise<Correspondence> {
    return this.createUseCase.executeTwo(request);
  }

  async update(id: number, command: CorrespondenceRequest): Promise<void> {
    await this.updateUseCase.executeTwo(id, command);
  }

  async delete(id: number): Promise<void> {
    await this.deleteUseCase.execute(id);
  }

  async searchApplicants(query: ApplicantSearchQuery) {
    return this.searchApplicant.execute(query);
  }

  async getApplicantsById(id: string) {
    return this.getApplicantById.execute(id);
  }

  async getCatalogs() {
    return this.getCorrespondenceCatalogsUseCase.execute();
  }

  async searchMailbox(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    return this.searchMailboxUseCase.execute(field, value);
  }

  async getZebraPrinters(): Promise<ZebraDevice[]> {
    return this.getZebraPrintersUseCase.execute();
  }

  async getDefaultPrinter(): Promise<ZebraDevice | null> {
    return this.getZebraPrintersUseCase.executeDefault();
  }

  async printSticker(correspondence: Correspondence, deviceUid: string): Promise<void> {
    await this.printCorrespondenceStickerUseCase.execute(correspondence, deviceUid);
  }
}
