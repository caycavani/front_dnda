import { inject } from '@angular/core';
import { DependencyRepository } from '../../domain/repositories/dependency.repository';
import { Dependency } from '../../domain/entities/dependency.entity';

export class GetDependenciesUseCase {
  private readonly repository = inject(DependencyRepository);

  async execute(): Promise<Dependency[]> {
    return await this.repository.getAll();
  }
}
