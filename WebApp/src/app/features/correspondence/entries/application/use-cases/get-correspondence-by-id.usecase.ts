import { inject, Injectable } from '@angular/core';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';
import { Correspondence } from '../../domain/entities/correspondence.entity';

@Injectable()
export class GetCorrespondenceByIdUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(id: number): Promise<Correspondence> {
    if (!id) throw new Error('CORRESPONDENCE_ID_REQUIRED');

    return await this.repository.getById(id);
  }
}
