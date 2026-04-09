import { Injectable, inject } from '@angular/core';
import { Correspondence } from '../../domain/entities/correspondence.entity';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';

@Injectable()
export class GetCorrespondenceByIdUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(id: number): Promise<Correspondence> {
    if (!id) throw new Error('CORRESPONDENCE_ID_REQUIRED');

    return await this.repository.getById(id);
  }
}
