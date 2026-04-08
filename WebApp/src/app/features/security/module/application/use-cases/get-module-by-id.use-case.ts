import { inject, Injectable } from '@angular/core';
import { ModuleRepository } from '../../domain/repositories/module-repository';
import { Module } from '../../domain/entities/module';

@Injectable({ providedIn: 'root' })
export class GetModuleByIdUseCase {
  private readonly repo = inject(ModuleRepository);

  execute(id: number): Promise<Module> {
    return this.repo.getById(id);
  }
}
