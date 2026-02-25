import { inject } from '@angular/core';
import { DependencyRepository } from '../../domain/repositories/dependency.repository';

export class DeleteDependencyUseCase {
  private readonly repository = inject(DependencyRepository);

  async execute(id: number): Promise<void> {
    if (!id) {
      throw new Error('DEPENDENCY_ID_REQUIRED');
    }

    await this.repository.delete(id);
  }
}
