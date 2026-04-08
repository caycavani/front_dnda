import { Injectable, signal, inject } from '@angular/core';
import { PermissionFacade } from '../facades/permission.facade';
import { Permission } from 'app/features/security/domain/entities/permission';

@Injectable({ providedIn: 'root' })
export class PermissionListViewModel {
  private readonly facade = inject(PermissionFacade);

  permissions = signal<Permission[]>([]);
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
        const result = await this.facade.getPermissionsList(this.page(), this.size());
        this.permissions.set(result.items);
        this.total.set(result.total);
        return;
      }

      if (this.filterField() === 'id') {
        const permission = await this.facade.getPermission(Number(this.filterValue()));
        this.permissions.set([permission]);
        this.total.set(1);
      }
    } catch {
      this.error.set('PERMISSION.LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  async changePage(pageIndex: number, pageSize: number) {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    await this.load();
  }

  async remove(id: number) {
    this.loading.set(true);

    try {
      await this.facade.deletePermission(id);
      await this.load();
    } catch {
      this.error.set('Permission.DELETE_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  setFilter(field: string, value: string) {
    this.filterField.set(field);
    this.filterValue.set(value);
  }
}
