import { Page } from 'app/shared/domain/page';
import { Module } from '../entities/module';

export abstract class ModuleRepository {
  abstract getAll(page: number, size: number): Promise<Page<Module>>;
  abstract getById(id: number): Promise<Module>;
  abstract create(Module: Module): Promise<Module>;
  abstract update(Module: Module): Promise<void>;
  abstract delete(id: number): Promise<void>;
}
