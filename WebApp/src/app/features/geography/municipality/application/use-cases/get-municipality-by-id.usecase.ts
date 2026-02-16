import { inject, Injectable } from '@angular/core';
import { MunicipalityRepository } from '../../domain/repositories/municipality-repository';
import { Municipality } from '../../domain/entities/municipality';

@Injectable()
export class GetMunicipalityByIdUseCase {
  private repo = inject(MunicipalityRepository);

  execute(id: number): Promise<Municipality> {
    return this.repo.getById(id);
  }
}
