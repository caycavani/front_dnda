import { Injectable, inject } from '@angular/core';
import { Departament } from '../../domain/entities/departament.entity';
import { DepartamentRepository } from '../../domain/repositories/departament.repository';

@Injectable()
export class GetDepartamentByIdUseCase {
  private readonly repository = inject(DepartamentRepository);

  async execute(id: number): Promise<Departament> {
    return this.repository.findById(id);
  }
}
