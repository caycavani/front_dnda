import { computed, Injectable, signal } from '@angular/core';
import { Permission } from '../domain/authorization/permission.model';
import { User } from '../domain/models/user.model';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly _user = signal<User | null>(null);
  user = this._user.asReadonly();

  private readonly _permissions = signal<Permission[]>([]);
  permissions = this._permissions.asReadonly();

  isAuthenticated = computed(() => this._user() !== null);

  start(user: User, permissions: Permission[]): void {
    this._user.set(user);
    this._permissions.set(permissions);
  }

  clear(): void {
    this._user.set(null);
    this._permissions.set([]);
  }
}
