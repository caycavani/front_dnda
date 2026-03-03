import { inject, Injectable, signal } from '@angular/core';
import { RoleFacade } from '../facades/role.facade';
import { Role } from 'app/features/security/domain/entities/role';

@Injectable({ providedIn: 'root' })
export class RoleListViewModel {
  private readonly facade = inject(RoleFacade);

  roles = signal<Role[]>([]);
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
      const result = await this.facade.getRolesList(this.page(), this.size());

      this.roles.set(result.items);
      this.total.set(result.total);

      if (this.filterField() === 'id') {
        const permission = await this.facade.getRoleDetail(Number(this.filterValue()));
        this.roles.set([permission]);
        this.total.set(1);
      }
    } catch {
      this.error.set('ROLE.LOAD_ERROR');
    } finally {
      this.loading.set(false);
    }
  }

  async changePage(page: number, size: number) {
    this.page.set(page);
    this.size.set(size);
    await this.load();
  }

  async remove(id: number) {
    await this.facade.deleteRole(id);
    await this.load();
  }

  setFilter(field: string, value: string) {
    this.filterField.set(field);
    this.filterValue.set(value);
  }
}
