import { inject, Injectable } from '@angular/core';
import { Departament } from '../../domain/entities/departament';
import { DepartamentRepository } from '../../domain/repositories/departament-repository';

@Injectable({ providedIn: 'root' })
export class GetDepartamentByIdUseCase {
  private readonly repo = inject(DepartamentRepository);

  execute(id: number): Promise<Departament> {
    return this.repo.getById(id);
  }
}
