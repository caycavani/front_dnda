import { computed, inject, Injectable, signal } from '@angular/core';
import { extractHttpError } from 'app/core/api/helpers/http-error.helper';
import { NotificationService } from 'app/core/ui/notifications/notification.service';
import { AssignRoleToUserCommand } from '../commands/assign-role-to-user.command';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { UserFacade } from '../facades/user.facade';
import { User } from '../../domain/entities/user';
import { UserSecurityChangesResult } from '../results/user-security-changes.result';

export interface UserFilters {
  id:       string;
  username: string;
}

export interface UserTableRow {
  id: number | null;
  fullName: string;
  username: string;
  email: string;
  dependency: string;
  status: string;
  country: { id: number; name: string };
  role: { id: number; name: string | null } | null;
  position: { id: number; name: string | null } | null;
}

@Injectable()
export class UserListViewModel {
  private readonly facade              = inject(UserFacade);
  private readonly notificationService = inject(NotificationService);

  users   = signal<User[]>([]);
  total   = signal(0);
  loading = signal(false);
  page    = signal(0);
  size    = signal(10);

  filters = signal<UserFilters>({ id: '', username: '' });

  tableRows = computed<UserTableRow[]>(() =>
    this.users().map((u) => ({
      id:         u.id,
      fullName:   [u.fullName, u.lastName, u.secondLastName].filter(Boolean).join(' '),
      username:   u.username,
      email:      u.email,
      dependency: u.dependency.name ?? 'Sin dependencia',
      status:     u.status,
      country:    u.country,
      role:       u.role,
      position:   u.position,
    }))
  );

  async load(): Promise<void> {
    this.loading.set(true);
    try {
      const { id, username } = this.filters();

      if (id) {
        const user = await this.facade.getById(Number(id));
        this.users.set([user]);
        this.total.set(1);
        return;
      }

      const result = await this.facade.getAll(
        this.page(),
        this.size(),
        username || undefined,
      );
      this.users.set(result.items);
      this.total.set(result.total);
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'Error al cargar los usuarios',
        detail:  extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  setFilters(partial: Partial<UserFilters>): void {
    this.filters.update((f) => ({ ...f, ...partial }));
  }

  clearFilters(): void {
    this.filters.set({ id: '', username: '' });
  }

  async inactivate(id: number): Promise<void> {
    this.loading.set(true);
    try {
      await this.facade.inactivate(id);
      this.users.update((list) =>
        list.map((u) => u.id === id ? { ...u, status: 'Inactive' } as any : u),
      );
      this.notificationService.show({ type: 'success', message: 'Usuario inactivado correctamente' });
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'Error al inactivar el usuario',
        detail:  extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  async update(id: number, command: UpsertUserCommand): Promise<void> {
    this.loading.set(true);
    try {
      await this.facade.update(id, command);
      await this.load();
      this.notificationService.show({ type: 'success', message: 'Usuario actualizado correctamente' });
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'Error al actualizar el usuario',
        detail:  extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }

  async changePage(pageIndex: number, pageSize: number): Promise<void> {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    await this.load();
  }

  prependUser(user: User): void {
    this.users.update((list) => [user, ...list]);
  }

  async applySecurityChanges(user: User, changes: UserSecurityChangesResult): Promise<void> {
    this.loading.set(true);
    try {
      if (changes.dependencyId !== undefined) {
        const cmd: UpsertUserCommand = {
          fullName:       user.fullName,
          lastName:       user.lastName,
          secondLastName: user.secondLastName,
          username:       user.username,
          email:          user.email,
          countryId:      user.country?.id ?? null,
          dependencyId:   changes.dependencyId,
          status:         user.status,
          expirationDate: null,
        };
        await this.facade.update(user.id!, cmd);
      }
      if (changes.roleId !== undefined && changes.roleId !== null) {
        const cmd: AssignRoleToUserCommand = { userId: user.id!, roleId: changes.roleId };
        await this.facade.assignRole(user.id, cmd);
      }
      await this.load();
      this.notificationService.show({ type: 'success', message: 'Cambios aplicados correctamente' });
    } catch (error: any) {
      this.notificationService.show({
        type:    'error',
        message: 'Error al aplicar los cambios',
        detail:  extractHttpError(error),
      });
    } finally {
      this.loading.set(false);
    }
  }
}
