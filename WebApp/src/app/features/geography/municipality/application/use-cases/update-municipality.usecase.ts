import { inject, Injectable } from '@angular/core';
import { MunicipalityRepository } from '../../domain/repositories/municipality-repository';
import { Municipality } from '../../domain/entities/municipality';

@Injectable()
export class UpdateMunicipalityUseCase {
  private repo = inject(MunicipalityRepository);

  execute(Municipality: Municipality): Promise<void> {
    return this.repo.update(Municipality);
  }
}
