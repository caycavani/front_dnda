import { inject, signal } from '@angular/core';
import { Dependency } from '../../domain/entities/dependency.entity';
import { DependencyFacade } from '../facades/dependency.facade';

export class DependencyListViewModel {
  private readonly facade = inject(DependencyFacade);

  dependencies = signal<Dependency[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  async load() {
    this.loading.set(true);
    try {
      const data = await this.facade.getAll();
      this.dependencies.set(data);
    } catch {
      this.error.set('DEPENDENCY_LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }
}
