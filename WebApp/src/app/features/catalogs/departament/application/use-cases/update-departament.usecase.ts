import { Injectable, inject } from '@angular/core';
import { Departament } from '../../domain/entities/departament.entity';
import { DepartamentRepository } from '../../domain/repositories/departament.repository';

@Injectable()
export class UpdateDepartamentUseCase {
  private readonly repository = inject(DepartamentRepository);

  async execute(departament: Departament): Promise<string> {
    return this.repository.update(departament);
  }
}
