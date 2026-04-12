import { Injectable, inject } from '@angular/core';
import { Departament } from '../../domain/entities/departament.entity';
import { DepartamentRepository } from '../../domain/repositories/departament.repository';

@Injectable()
export class CreateDepartamentUseCase {
  private readonly repository = inject(DepartamentRepository);

  async execute(
    data: Omit<Departament, 'departamentId' | 'countryName' | 'stateName'>,
  ): Promise<Departament> {
    return this.repository.create(data);
  }
}
