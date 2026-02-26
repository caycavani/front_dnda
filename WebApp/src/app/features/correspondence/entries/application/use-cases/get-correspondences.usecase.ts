import { inject } from '@angular/core';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { Correspondence } from '../../domain/entities/correspondence.entity';

export class GetCorrespondencesUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(): Promise<Correspondence[]> {
    return await this.repository.getAll();
  }
}
