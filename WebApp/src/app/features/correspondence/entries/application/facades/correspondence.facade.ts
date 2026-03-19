import { Injectable, inject } from '@angular/core';
import { GetCorrespondencesUseCase } from '../use-cases/get-correspondences.usecase';
import { CreateCorrespondenceUseCase } from '../use-cases/create-correspondence.usecase';
import { UpdateCorrespondenceUseCase } from '../use-cases/update-correspondence.usecase';
import { DeleteCorrespondenceUseCase } from '../use-cases/delete-correspondence.usecase';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { UpsertCorrespondenceCommand } from '../commands/upsert-correspondence.command';
import { GetCorrespondenceCatalogsUseCase } from '../use-cases/get-correspondences-catalogs.use-case';
import { CorrespondenceFilterField } from '../../constants/correspondence.constants';
import { SearchMailboxUseCase } from '../use-cases/search-mailbox.usecase';
import { GetCorrespondenceByStatusUseCase } from '../use-cases/get-correspondence-by-status.usecase';
import { Page } from 'app/shared/domain/page';
import { GetCorrespondenceByIdUseCase } from '../use-cases/get-correspondence-by-id.usecase';
import { SearchApplicantUseCase } from '../use-cases/search-applicant.usecase';
import { GetApplicantByIdUseCase } from '../use-cases/get-applicant-by-id.usecase';
import { ApplicantSearchQuery } from '../../domain/repositories/applicant-search.repository';
import { CorrespondenceRequest } from '../../domain/entities/correspondence-request';
import { GetRepresentativeQualitiesUseCase } from '../use-cases/get-representative-qualities.usecase';
import { RepresentativeQualityRef } from '../../domain/references/representative-quality.ref';
import { GetCorrespondenceDoucmentTypesUseCase } from '../use-cases/get-correspondences-document-type.use-case';
import { DocumentTypeRef } from '../../domain/references/document-types';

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
  private readonly getApplicantById = inject(GetApplicantByIdUseCase);
  private readonly getRepresentativeQualitiesUseCase = inject(GetRepresentativeQualitiesUseCase);
  private readonly getCorrespondenceDoucmentTypesUseCase = inject(
    GetCorrespondenceDoucmentTypesUseCase,
  );

  async getCorrespondenceDoucmentTypes(): Promise<Page<DocumentTypeRef>> {
    return this.getCorrespondenceDoucmentTypesUseCase.execute();
  }

  async getRepresentativeQualities(requesterId: number): Promise<Page<RepresentativeQualityRef>> {
    return this.getRepresentativeQualitiesUseCase.execute(requesterId);
  }

  async getAll(page?: number | null, size?: number | null): Promise<Page<Correspondence>> {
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

  async createCorrespondenceEntry(request: CorrespondenceRequest) {
    return this.createUseCase.executeTwo(request);
  }

  async update(id: number, command: UpsertCorrespondenceCommand): Promise<void> {
    await this.updateUseCase.execute(id, command);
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

  getCatalogs() {
    return this.getCorrespondenceCatalogsUseCase.execute();
  }

  async searchMailbox(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    return this.searchMailboxUseCase.execute(field, value);
  }
}
