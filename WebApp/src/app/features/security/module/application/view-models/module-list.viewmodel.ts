import { inject, Injectable, signal } from '@angular/core';
import { ModuleFacade } from '../facades/module.facade';
import { Module } from '../../domain/entities/module';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';

@Injectable({ providedIn: 'root' })
export class ModuleListViewModel {
  private readonly facade = inject(ModuleFacade);
  private readonly notificationService = inject(NotificationService);
  readonly isSearchMode = signal(false);

  modules = signal<Module[]>([]);
  total = signal(0);

  loading = signal(false);

  page = signal(0);
  size = signal(10);

  filterField = signal<string | null>(null);
  filterValue = signal<string>('');

  async load() {
    this.loading.set(true);

    const hasFilter = !!this.filterField() && !!this.filterValue();
    this.isSearchMode.set(hasFilter); 

    try {
      if (!hasFilter) {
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
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.security.module.load.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number) {
    this.loading.set(true);

    try {
      await this.facade.delete(id);
      await this.load();
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.security.module.delete.error',
        detail: extractHttpError(error),
      });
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
