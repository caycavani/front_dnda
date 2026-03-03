import { inject, Injectable } from '@angular/core';
import { DepartamentRepository } from '../../domain/repositories/departament-repository';
import { Departament } from '../../domain/entities/departament';

@Injectable()
export class GetDepartamentsUseCase {
  private readonly repo = inject(DepartamentRepository);

  execute(): Promise<Departament[]> {
    return this.repo.getAll();
  }
}
