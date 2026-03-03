import { inject, Injectable } from '@angular/core';
import { GetDependenciesUseCase } from '../use-cases/get-dependencies.usecase';
import { Dependency } from '../../domain/entities/dependency.entity';

@Injectable({ providedIn: 'root' })
export class DependencyFacade {
  private readonly getDependenciesUseCase = inject(GetDependenciesUseCase);

  async getAll(): Promise<Dependency[]> {
    return await this.getDependenciesUseCase.execute();
  }
}
