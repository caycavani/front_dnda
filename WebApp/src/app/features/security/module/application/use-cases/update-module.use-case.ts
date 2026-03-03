import { inject, Injectable } from '@angular/core';
import { ModuleRepository } from '../../domain/repositories/module-repository';
import { Module } from '../../domain/entities/module';

@Injectable({ providedIn: 'root' })
export class UpdateModuleUseCase {
    private readonly repo = inject(ModuleRepository);

  execute(module: Module): Promise<void> {
    return this.repo.update(module);
  }
}
