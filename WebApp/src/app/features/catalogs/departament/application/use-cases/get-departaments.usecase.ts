import { Injectable, inject } from '@angular/core';
import { Page } from 'app/shared/domain/page';
import { Departament } from '../../domain/entities/departament.entity';
import { DepartamentRepository } from '../../domain/repositories/departament.repository';

@Injectable()
export class GetDepartamentsUseCase {
  private readonly repository = inject(DepartamentRepository);

  async execute(page = 0, size = 10): Promise<Page<Departament>> {
    return this.repository.findAll(page, size);
  }
}
