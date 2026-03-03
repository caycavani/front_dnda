import { inject, Injectable } from '@angular/core';
import { DepartamentRepository } from '../../domain/repositories/departament-repository';
import { Departament } from '../../domain/entities/departament';

@Injectable()
export class CreateDepartamentUseCase {
  private readonly repo = inject(DepartamentRepository);

  execute(departament: Departament): Promise<Departament> {
    return this.repo.create(departament);
  }
}
