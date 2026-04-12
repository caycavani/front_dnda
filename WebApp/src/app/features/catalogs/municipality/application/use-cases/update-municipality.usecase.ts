import { Injectable, inject } from '@angular/core';
import { Municipality } from '../../domain/entities/municipality.entity';
import { MunicipalityRepository } from '../../domain/repositories/municipality.repository';

@Injectable()
export class UpdateMunicipalityUseCase {
  private readonly repository = inject(MunicipalityRepository);

  async execute(municipality: Municipality): Promise<string> {
    return this.repository.update(municipality);
  }
}
