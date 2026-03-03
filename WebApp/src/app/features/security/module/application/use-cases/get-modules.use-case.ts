import { inject, Injectable } from '@angular/core';
import { ModuleRepository } from '../../domain/repositories/module-repository';
import { Page } from 'app/shared/domain/page';
import { Module } from '../../domain/entities/module';

@Injectable({ providedIn: 'root' })
export class GetModulesUseCase {
  private readonly repo = inject(ModuleRepository);

  execute(page: number, size: number): Promise<Page<Module>> {
    return this.repo.getAll(page, size);
  }
}
