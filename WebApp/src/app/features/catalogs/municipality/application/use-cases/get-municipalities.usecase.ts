import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Municipality } from '../../domain/entities/municipality.entity';
import { MunicipalityRepository } from '../../domain/repositories/municipality.repository';

@Injectable()
export class GetMunicipalitiesUseCase {
  private readonly repository = inject(MunicipalityRepository);

  async execute(page = 0, size = 10): Promise<Page<Municipality>> {
    return this.repository.findAll(page, size);
  }
}
