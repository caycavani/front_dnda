import { inject, Injectable, signal } from '@angular/core';
import { ModuleFacade } from '../facades/module.facade';
import { Module } from '../../domain/entities/module';

@Injectable({ providedIn: 'root' })
export class ModuleListViewModel {
  private readonly facade = inject(ModuleFacade);

  modules = signal<Module[]>([]);
  total = signal(0);

  loading = signal(false);
  error = signal<string | null>(null);

  page = signal(0);
  size = signal(10);

  filterField = signal<string | null>(null);
  filterValue = signal<string>('');

  async load() {
    this.loading.set(true);
    this.error.set(null);

    try {
      if (!this.filterField() || !this.filterValue()) {
        const result = await this.facade.getAll(this.page(), this.size());
        this.modules.set(result.items);
        this.total.set(result.total);
        return;
      }

      if (this.filterField() === 'id') {
        const module = await this.facade.getById(Number(this.filterValue()));
        this.modules.set([module]);
        this.total.set(1);
      }
    } catch {
      this.error.set('MODULE.LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number) {
    this.loading.set(true);

    try {
      await this.facade.delete(id);
      await this.load();
    } catch {
      this.error.set('MODULE.DELETE_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  async changePage(pageIndex: number, pageSize: number) {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    await this.load();
  }

  setFilter(field: string, value: string) {
    this.filterField.set(field);
    this.filterValue.set(value);
  }
}
