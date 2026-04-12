import { Injectable, inject } from '@angular/core';
import { DepartamentRepository } from '../../domain/repositories/departament.repository';

@Injectable()
export class DeleteDepartamentUseCase {
  private readonly repository = inject(DepartamentRepository);

  async execute(id: number): Promise<void> {
    if (!id) throw new Error('DEPARTAMENT_ID_REQUIRED');
    return this.repository.remove(id);
  }
}
