import { Injectable, inject } from '@angular/core';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';

@Injectable()
export class GetCorrespondenceByStatusUseCase {
  private readonly repo = inject(CorrespondenceRepository);

  async execute(status: number): Promise<Correspondence[]> {
    return this.repo.getByStatus(status);
  }
}
