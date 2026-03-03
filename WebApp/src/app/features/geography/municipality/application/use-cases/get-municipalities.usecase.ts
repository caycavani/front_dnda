import { inject, Injectable } from '@angular/core';
import { MunicipalityRepository } from '../../domain/repositories/municipality-repository';
import { Municipality } from '../../domain/entities/municipality';

@Injectable()
export class GetMunicipalitiessUseCase {
  private readonly repo = inject(MunicipalityRepository);

  execute(): Promise<Municipality[]> {
    return this.repo.getAll();
  }
}
