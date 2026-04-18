import { DependencyRef } from 'app/features/correspondence/_shared/domain/references/dependency-ref';

export abstract class DependencyRepository {
  abstract getAll(): Promise<DependencyRef[]>;
}
