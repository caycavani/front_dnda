import { inject, Injectable, signal } from '@angular/core';
import { User } from '../../domain/entities/user';
import { UserFacade } from '../facades/user.facade';
import { UpsertUserCommand } from '../commands/upsert-user.command';
import { AssignRoleToUserCommand } from '../commands/assign-role-to-user.command';
import { UserSecurityChangesResult } from '../results/user-security-changes.result';
export type UiEvent = { type: 'success'; key: string } | { type: 'error'; key: string } | null;

export type UserFilterField = 'id' | 'username' | null;

@Injectable({ providedIn: 'root' })
export class UserListViewModel {
  private readonly facade = inject(UserFacade);

  users = signal<User[]>([]);
  total = signal(0);
  loading = signal(false);

  page = signal(0);
  size = signal(10);

  filterField = signal<UserFilterField>(null);
  filterValue = signal('');

  uiEvent = signal<UiEvent>(null);

  async load() {
    this.loading.set(true);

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
      this.uiEvent.set({ type: 'error', key: 'USER.LOAD_ERROR' });
    } finally {
      this.loading.set(false);
    }
  }

  async remove(id: number) {
    this.loading.set(true);

    try {
      await this.facade.delete(id);
      this.uiEvent.set({ type: 'success', key: 'USER.DELETED' });
      await this.load();
    } catch {
      this.uiEvent.set({ type: 'error', key: 'USER.DELETE_ERROR' });
    } finally {
      this.loading.set(false);
    }
  }

  async create(command: UpsertUserCommand) {
    this.loading.set(true);

    try {
      await this.facade.create(command);
      this.uiEvent.set({ type: 'success', key: 'USER.CREATED' });
      await this.load();
    } catch {
      this.uiEvent.set({ type: 'error', key: 'USER.CREATE_ERROR' });
    } finally {
      this.loading.set(false);
    }
  }

  async update(id: number, command: UpsertUserCommand) {
    this.loading.set(true);

    try {
      await this.facade.update(id, command);
      this.uiEvent.set({ type: 'success', key: 'USER.UPDATED' });
      await this.load();
    } catch {
      this.uiEvent.set({ type: 'error', key: 'USER.UPDATE_ERROR' });
    } finally {
      this.loading.set(false);
    }
  }

  async changePage(pageIndex: number, pageSize: number) {
    this.page.set(pageIndex);
    this.size.set(pageSize);
    await this.load();
  }

  setFilter(field: UserFilterField, value: string) {
    this.filterField.set(field);
    this.filterValue.set(value);
  }

  async assignRole(idUser: number, command: AssignRoleToUserCommand) {
    await this.facade.assignRole(idUser, command);
    this.uiEvent.set({ type: 'success', key: 'USER.ROLE_UPDATED' });
    await this.load();
  }

  async applySecurityChanges(user: User, changes: UserSecurityChangesResult) {
    try {
      if (changes.dependencyId !== undefined) {
        const updateUserCommand: UpsertUserCommand = {
          fullName: user.fullName,
          lastName: user.lastName,
          secondLastName: user.secondLastName,
          username: user.username,
          email: user.email,
          countryId: user.country?.id ?? null,
          dependencyId: changes.dependencyId,
          status: user.status,
          password: undefined,
          expirationDate: null,
        };

        await this.facade.update(user.id!, updateUserCommand);
      }

      if (changes.roleId !== undefined && changes.roleId !== null) {
        const command: AssignRoleToUserCommand = {
          userId: user.id!,
          roleId: changes.roleId,
        };

        await this.facade.assignRole(user.id, command);
      }

      this.uiEvent.set({ type: 'success', key: 'USER.ROLE_UPDATED' });

      await this.load();
    } catch {
      this.uiEvent.set({ type: 'error', key: 'USER.ROLE_UPDATED' });
    }
  }
}
