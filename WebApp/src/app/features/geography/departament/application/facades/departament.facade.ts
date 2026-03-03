import { Injectable, inject } from '@angular/core';
import { GetDepartamentsUseCase } from '../use-cases/get-departament.usecase';
import { GetDepartamentByIdUseCase } from '../use-cases/get-departament-by-id.usecase';
import { CreateDepartamentUseCase } from '../use-cases/create-departament.usecase';
import { UpdateDepartamentUseCase } from '../use-cases/update-departament.usecase';
import { DeleteDepartamentUseCase } from '../use-cases/delete-departament.usecase';
import { Departament } from '../../domain/entities/departament';

@Injectable({ providedIn: 'root' })
export class DepartamentFacade {
  private readonly getDepartaments = inject(GetDepartamentsUseCase);
  private readonly getById = inject(GetDepartamentByIdUseCase);
  private readonly create = inject(CreateDepartamentUseCase);
  private readonly update = inject(UpdateDepartamentUseCase);
  private readonly delete = inject(DeleteDepartamentUseCase);

  getDepartamentsList(): Promise<Departament[]> {
    return this.getDepartaments.execute();
  }

  getDepartament(id: number): Promise<Departament> {
    return this.getById.execute(id);
  }

  createDepartament(Departament: Departament): Promise<Departament> {
    return this.create.execute(Departament);
  }

  updateDepartament(Departament: Departament): Promise<void> {
    return this.update.execute(Departament);
  }

  deleteDepartament(id: number): Promise<void> {
    return this.delete.execute(id);
  }
}
