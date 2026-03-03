import { inject, Injectable } from '@angular/core';
import { Departament } from '../../domain/entities/departament';
import { DepartamentRepository } from '../../domain/repositories/departament-repository';

@Injectable({ providedIn: 'root' })
export class UpdateDepartamentUseCase {
  private readonly repo = inject(DepartamentRepository);

  execute(departament: Departament): Promise<void> {
    return this.repo.update(departament);
  }
}
