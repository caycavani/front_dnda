import { inject, Injectable } from '@angular/core';
import { CorrespondenceRepository } from '../../domain/repositories/correspondence.repository';

@Injectable()
export class DeleteCorrespondenceUseCase {
  private readonly repository = inject(CorrespondenceRepository);

  async execute(id: number): Promise<void> {
    if (!id) throw new Error('CORRESPONDENCE_ID_REQUIRED');

    await this.repository.delete(id);
  }
}
