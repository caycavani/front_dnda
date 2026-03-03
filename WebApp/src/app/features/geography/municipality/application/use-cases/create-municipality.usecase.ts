import { inject, Injectable } from '@angular/core';
import { MunicipalityRepository } from '../../domain/repositories/municipality-repository';
import { Municipality } from '../../domain/entities/municipality';

@Injectable()
export class CreateMunicipalityUseCase {
  private readonly repo = inject(MunicipalityRepository);

  execute(municipality: Municipality): Promise<Municipality> {
    return this.repo.create(municipality);
  }
}
