import { inject, Injectable } from '@angular/core';
import { MunicipalityRepository } from '../../domain/repositories/municipality-repository';
import { Municipality } from '../../domain/entities/municipality';

@Injectable({ providedIn: 'root' })
export class GetMunicipalityByIdUseCase {
  private readonly repo = inject(MunicipalityRepository);

  execute(id: number): Promise<Municipality> {
    return this.repo.getById(id);
  }
}
