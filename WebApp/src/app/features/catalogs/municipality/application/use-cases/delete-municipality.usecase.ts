import { Injectable, inject } from '@angular/core';
import { MunicipalityRepository } from '../../domain/repositories/municipality.repository';

@Injectable()
export class DeleteMunicipalityUseCase {
  private readonly repository = inject(MunicipalityRepository);

  async execute(id: number): Promise<void> {
    if (!id) throw new Error('MUNICIPALITY_ID_REQUIRED');
    return this.repository.remove(id);
  }
}
