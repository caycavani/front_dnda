import { signal } from '@angular/core';
import { inject } from '@angular/core';
import { DependencyFacade } from '../facades/dependency.facade';
import { Dependency } from '../../domain/entities/dependency.entity';

export class DependencyListViewModel {
  private facade = inject(DependencyFacade);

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
