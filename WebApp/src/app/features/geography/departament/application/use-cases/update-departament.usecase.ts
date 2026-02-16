import { inject, Injectable } from '@angular/core';
import { Departament } from '../../domain/entities/departament';
import { DepartamentRepository } from '../../domain/repositories/departament-repository';

@Injectable()
export class UpdateDepartamentUseCase {
  private repo = inject(DepartamentRepository);

  execute(departament: Departament): Promise<void> {
    return this.repo.update(departament);
  }
}
