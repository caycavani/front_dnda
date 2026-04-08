import { inject } from '@angular/core';
import { DependencyRepository } from '../../domain/repositories/dependency.repository';
import { Dependency } from '../../domain/entities/dependency.entity';

export class GetDependencyByIdUseCase {
  private readonly repository = inject(DependencyRepository);

  async execute(id: number): Promise<Dependency> {
    if (!id) {
      throw new Error('DEPENDENCY_ID_REQUIRED');
    }

    return await this.repository.getById(id);
  }
}
