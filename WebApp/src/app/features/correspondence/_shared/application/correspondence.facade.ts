import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Correspondence } from '../domain/entities/correspondence.entity';
import { CorrespondenceFilterField } from '../domain/repositories/correspondence.repository';
import { GetCorrespondenceByIdUseCase } from './use-cases/get-correspondence-by-id.usecase';
import { GetCorrespondenceByStatusUseCase } from './use-cases/get-correspondence-by-status.usecase';
import { GetCorrespondencesUseCase } from './use-cases/get-correspondences.usecase';
import { SearchMailboxUseCase } from './use-cases/search-mailbox.usecase';

@Injectable()
export class CorrespondenceFacade {
  private readonly getAllUseCase = inject(GetCorrespondencesUseCase);
  private readonly getByIdUseCase = inject(GetCorrespondenceByIdUseCase);
  private readonly getByStatusUseCase = inject(GetCorrespondenceByStatusUseCase);
  private readonly searchMailboxUseCase = inject(SearchMailboxUseCase);

  async getAll(page?: number | null, size?: number | null): Promise<Page<Correspondence> | null> {
    return this.getAllUseCase.execute(page, size);
  }

  async getById(id: number): Promise<Correspondence> {
    return this.getByIdUseCase.execute(id);
  }

  async getByStatus(status: number): Promise<Correspondence[]> {
    return this.getByStatusUseCase.execute(status);
  }

  async searchMailbox(field: CorrespondenceFilterField, value: string): Promise<Correspondence[]> {
    return this.searchMailboxUseCase.execute(field, value);
  }
}
