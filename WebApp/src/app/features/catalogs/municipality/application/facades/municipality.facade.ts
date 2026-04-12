import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Municipality } from '../../domain/entities/municipality.entity';
import { CreateMunicipalityUseCase } from '../use-cases/create-municipality.usecase';
import { DeleteMunicipalityUseCase } from '../use-cases/delete-municipality.usecase';
import { GetMunicipalitiesUseCase } from '../use-cases/get-municipalities.usecase';
import { GetMunicipalityByIdUseCase } from '../use-cases/get-municipality-by-id.usecase';
import { UpdateMunicipalityUseCase } from '../use-cases/update-municipality.usecase';

@Injectable()
export class MunicipalityFacade {
  private readonly getAllUseCase   = inject(GetMunicipalitiesUseCase);
  private readonly getByIdUseCase = inject(GetMunicipalityByIdUseCase);
  private readonly createUseCase  = inject(CreateMunicipalityUseCase);
  private readonly updateUseCase  = inject(UpdateMunicipalityUseCase);
  private readonly deleteUseCase  = inject(DeleteMunicipalityUseCase);

  getAll(page?: number, size?: number): Promise<Page<Municipality>> {
    return this.getAllUseCase.execute(page, size);
  }

  getById(id: number): Promise<Municipality> {
    return this.getByIdUseCase.execute(id);
  }

  create(
    data: Omit<Municipality, 'municipalityId' | 'departamentName' | 'stateName'>,
  ): Promise<Municipality> {
    return this.createUseCase.execute(data);
  }

  update(municipality: Municipality): Promise<string> {
    return this.updateUseCase.execute(municipality);
  }

  remove(id: number): Promise<void> {
    return this.deleteUseCase.execute(id);
  }
}
