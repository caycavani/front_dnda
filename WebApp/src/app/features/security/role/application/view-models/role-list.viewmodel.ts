import { inject, Injectable, signal } from '@angular/core';
import { RoleFacade } from '../facades/role.facade';
import { Role } from 'app/features/security/domain/entities/role';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';

@Injectable()
export class RoleListViewModel {
  private readonly facade = inject(RoleFacade);
  private readonly notificationService = inject(NotificationService);
  readonly isSearchMode = signal(false);

  roles = signal<Role[]>([]);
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
        const result = await this.facade.getRolesList(this.page(), this.size());
        this.roles.set(result.items);
        this.total.set(result.total);
        return;
      }

      if (this.filterField() === 'id') {
        const permission = await this.facade.getRoleDetail(Number(this.filterValue()));
        this.roles.set([permission]);
        this.total.set(1);
      }
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.security.roles.load.error',
        detail: extractHttpError(error),
      });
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
    this.loading.set(true);

    try {
      await this.facade.deleteRole(id);
      await this.load();
    } catch (error: any) {
      this.notificationService.show({
        type: 'error',
        message: 'features.security.roles.delete.error',
        detail: extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  setFilter(field: string, value: string) {
    this.filterField.set(field);
    this.filterValue.set(value);
  }
}
