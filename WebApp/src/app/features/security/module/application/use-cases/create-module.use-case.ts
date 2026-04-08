import { inject, Injectable } from '@angular/core';
import { ModuleRepository } from '../../domain/repositories/module-repository';
import { Module } from '../../domain/entities/module';

@Injectable({ providedIn: 'root' })
export class CreateModuleUseCase {
  private readonly repo = inject(ModuleRepository);

  execute(module: Module): Promise<Module> {
    return this.repo.create(module);
  }
}
