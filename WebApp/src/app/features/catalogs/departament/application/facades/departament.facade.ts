import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Departament } from '../../domain/entities/departament.entity';
import { CreateDepartamentUseCase } from '../use-cases/create-departament.usecase';
import { DeleteDepartamentUseCase } from '../use-cases/delete-departament.usecase';
import { GetDepartamentByIdUseCase } from '../use-cases/get-departament-by-id.usecase';
import { GetDepartamentsUseCase } from '../use-cases/get-departaments.usecase';
import { UpdateDepartamentUseCase } from '../use-cases/update-departament.usecase';

@Injectable()
export class DepartamentFacade {
  private readonly getAllUseCase   = inject(GetDepartamentsUseCase);
  private readonly getByIdUseCase = inject(GetDepartamentByIdUseCase);
  private readonly createUseCase  = inject(CreateDepartamentUseCase);
  private readonly updateUseCase  = inject(UpdateDepartamentUseCase);
  private readonly deleteUseCase  = inject(DeleteDepartamentUseCase);

  getAll(page?: number, size?: number): Promise<Page<Departament>> {
    return this.getAllUseCase.execute(page, size);
  }

  getById(id: number): Promise<Departament> {
    return this.getByIdUseCase.execute(id);
  }

  create(
    data: Omit<Departament, 'departamentId' | 'countryName' | 'stateName'>,
  ): Promise<Departament> {
    return this.createUseCase.execute(data);
  }

  update(departament: Departament): Promise<string> {
    return this.updateUseCase.execute(departament);
  }

  remove(id: number): Promise<void> {
    return this.deleteUseCase.execute(id);
  }
}
