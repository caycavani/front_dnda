import { Injectable, inject } from '@angular/core';
import { GetMunicipalitiessUseCase } from '../use-cases/get-municipalities.usecase';
import { GetMunicipalityByIdUseCase } from '../use-cases/get-municipality-by-id.usecase';
import { CreateMunicipalityUseCase } from '../use-cases/create-municipality.usecase';
import { UpdateMunicipalityUseCase } from '../use-cases/update-municipality.usecase';
import { DeleteMunicipalityUseCase } from '../use-cases/delete-municipality.usecase';
import { Municipality } from '../../domain/entities/municipality';

@Injectable({ providedIn: 'root' })
export class MunicipalityFacade {
  private readonly getMunicipalitys = inject(GetMunicipalitiessUseCase);
  private readonly getById = inject(GetMunicipalityByIdUseCase);
  private readonly create = inject(CreateMunicipalityUseCase);
  private readonly update = inject(UpdateMunicipalityUseCase);
  private readonly delete = inject(DeleteMunicipalityUseCase);

  getMunicipalitysList(): Promise<Municipality[]> {
    return this.getMunicipalitys.execute();
  }

  getMunicipality(id: number): Promise<Municipality> {
    return this.getById.execute(id);
  }

  createMunicipality(Municipality: Municipality): Promise<Municipality> {
    return this.create.execute(Municipality);
  }

  updateMunicipality(Municipality: Municipality): Promise<void> {
    return this.update.execute(Municipality);
  }

  deleteMunicipality(id: number): Promise<void> {
    return this.delete.execute(id);
  }
}
