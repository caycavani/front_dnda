import { inject, Injectable } from '@angular/core';
import { GetModulesUseCase } from '../use-cases/get-modules.use-case';
import { GetModuleByIdUseCase } from '../use-cases/get-module-by-id.use-case';
import { CreateModuleUseCase } from '../use-cases/create-module.use-case';
import { UpdateModuleUseCase } from '../use-cases/update-module.use-case';
import { DeleteModuleUseCase } from '../use-cases/delete-module.use-case';
import { Module } from '../../domain/entities/module';

@Injectable({ providedIn: 'root' })
export class ModuleFacade {
  private readonly getModulesUseCase = inject(GetModulesUseCase);
  private readonly getModuleByIdUseCase = inject(GetModuleByIdUseCase);
  private readonly createModuleUseCase = inject(CreateModuleUseCase);
  private readonly updateModuleUseCase = inject(UpdateModuleUseCase);
  private readonly deleteModuleUseCase = inject(DeleteModuleUseCase);

  getAll(page: number, size: number) {
    return this.getModulesUseCase.execute(page, size);
  }

  getById(id: number) {
    return this.getModuleByIdUseCase.execute(id);
  }

  create(module: Module) {
    return this.createModuleUseCase.execute(module);
  }

  update(module: Module) {
    return this.updateModuleUseCase.execute(module);
  }

  delete(id: number) {
    return this.deleteModuleUseCase.execute(id);
  }
}
