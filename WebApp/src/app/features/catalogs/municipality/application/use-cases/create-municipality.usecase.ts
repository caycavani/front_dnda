import { Injectable, inject } from '@angular/core';
import { Municipality } from '../../domain/entities/municipality.entity';
import { MunicipalityRepository } from '../../domain/repositories/municipality.repository';

@Injectable()
export class CreateMunicipalityUseCase {
  private readonly repository = inject(MunicipalityRepository);

  async execute(
    data: Omit<Municipality, 'municipalityId' | 'departamentName' | 'stateName'>,
  ): Promise<Municipality> {
    return this.repository.create(data);
  }
}
