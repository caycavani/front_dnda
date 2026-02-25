import { inject } from '@angular/core';
import { DependencyRepository } from '../../domain/repositories/dependency.repository';
import { Dependency } from '../../domain/entities/dependency.entity';

export interface UpdateDependencyCommand {
  id: number;
  name: string;
  code: string;
}

export class UpdateDependencyUseCase {
  private readonly repository = inject(DependencyRepository);

  async execute(command: UpdateDependencyCommand): Promise<void> {

    const dependency = new Dependency(command.id, command.name, command.code);

    await this.repository.update(command.id, dependency);
  }
}
