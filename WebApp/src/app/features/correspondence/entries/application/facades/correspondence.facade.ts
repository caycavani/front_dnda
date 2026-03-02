import { Injectable, inject } from '@angular/core';
import { GetCorrespondencesUseCase } from '../use-cases/get-correspondences.usecase';
import { CreateCorrespondenceUseCase } from '../use-cases/create-correspondence.usecase';
import { UpdateCorrespondenceUseCase } from '../use-cases/update-correspondence.usecase';
import { DeleteCorrespondenceUseCase } from '../use-cases/delete-correspondence.usecase';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { UpsertCorrespondenceCommand } from '../commands/upsert-correspondence.command';
import { GetCorrespondenceCatalogsUseCase } from '../use-cases/get-correspondences-catalogs.use-case';

@Injectable({ providedIn: 'root' })
export class CorrespondenceFacade {
  private readonly getAllUseCase = inject(GetCorrespondencesUseCase);
  private readonly createUseCase = inject(CreateCorrespondenceUseCase);
  private readonly updateUseCase = inject(UpdateCorrespondenceUseCase);
  private readonly deleteUseCase = inject(DeleteCorrespondenceUseCase);
  private readonly getCorrespondenceCatalogsUseCase = inject(GetCorrespondenceCatalogsUseCase);

  async getAll(): Promise<Correspondence[]> {
    return await this.getAllUseCase.execute();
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
}
