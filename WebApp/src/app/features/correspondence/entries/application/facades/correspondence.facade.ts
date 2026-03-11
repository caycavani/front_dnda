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

  async update(id: number, command: UpsertCorrespondenceCommand): Promise<void> {
    await this.updateUseCase.execute(id, command);
  }

  async delete(id: number): Promise<void> {
    await this.deleteUseCase.execute(id);
  }

  getCatalogs() {
    return this.getCorrespondenceCatalogsUseCase.execute();
  }

  async searchMailbox(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    return this.searchMailboxUseCase.execute(field, value);
  }
}
