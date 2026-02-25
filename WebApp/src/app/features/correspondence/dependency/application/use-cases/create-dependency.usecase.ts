import { inject } from '@angular/core';
import { DependencyRepository } from '../../domain/repositories/dependency.repository';
import { Dependency } from '../../domain/entities/dependency.entity';

export interface CreateDependencyCommand {
  name: string;
  code: string;
}

export class CreateDependencyUseCase {
  private readonly repository = inject(DependencyRepository);

  async execute(command: CreateDependencyCommand): Promise<Dependency> {
    const dependency = new Dependency(null, command.name, command.code);

    return await this.repository.create(dependency);
  }
}
