import { inject, Injectable, signal } from '@angular/core';
import { User } from '../../domain/entities/User';
import { UserFacade } from '../facades/user.facade';

@Injectable()
export class UserListViewModel {
  private facade = inject(UserFacade);

  users = signal<User[]>([]);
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
        this.users.set(result.items);
        this.total.set(result.total);
        return;
      }

      if (this.filterField() === 'id') {
        const user = await this.facade.getById(Number(this.filterValue()));
        this.users.set([user]);
        this.total.set(1);
      }
    } catch {
      this.error.set('USER.LOAD_ERROR');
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
      this.error.set('USER.DELETE_ERROR');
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
