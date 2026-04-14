import { Injectable, inject } from '@angular/core';
import { Municipality } from '../../domain/entities/municipality.entity';
import { MunicipalityRepository } from '../../domain/repositories/municipality.repository';

@Injectable()
export class GetMunicipalityByIdUseCase {
  private readonly repository = inject(MunicipalityRepository);

  async execute(id: number): Promise<Municipality> {
    return this.repository.findById(id);
  }
}
