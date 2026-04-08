import { Dependency } from '../entities/dependency.entity';

export abstract class DependencyRepository {
  abstract getAll(): Promise<Dependency[]>;
  abstract getById(id: number): Promise<Dependency>;
  abstract create(dependency: Dependency): Promise<Dependency>;
  abstract update(id: number, dependency: Dependency): Promise<void>;
  abstract delete(id: number): Promise<void>;
}
