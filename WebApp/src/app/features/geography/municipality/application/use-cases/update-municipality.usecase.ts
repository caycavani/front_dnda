import { inject, Injectable } from '@angular/core';
import { MunicipalityRepository } from '../../domain/repositories/municipality-repository';
import { Municipality } from '../../domain/entities/municipality';

@Injectable({ providedIn: 'root' })
export class UpdateMunicipalityUseCase {
  private readonly repo = inject(MunicipalityRepository);

  execute(Municipality: Municipality): Promise<void> {
    return this.repo.update(Municipality);
  }
}
