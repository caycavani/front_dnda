import { computed, inject, Injectable, signal } from '@angular/core';
import { TokenStorage } from '../infrastructure/security/token.storage';
import { Permission } from '../domain/authorization/permission.model';
import { mapAuthoritiesToPermissions } from '../infrastructure/security/jwt-permission.mapper';
import { decodeJwtPayload } from '../infrastructure/security/jwt-payload.decoder';
import { User } from '../domain/models/user.model';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private tokenStorage = inject(TokenStorage);

  // identidad
  private _user = signal<User | null>(null);
  user = this._user.asReadonly();

  // permisos
  private _permissions = signal<Permission[]>([]);
  permissions = this._permissions.asReadonly();

  // estado auth
  isAuthenticated = computed(() => this._user() !== null);

  restore(token: string) {
    const payload = decodeJwtPayload(token);

    this._user.set({
      id: payload.UserId,
      username: payload.unique_name,
    });

    const authorities = payload.authorities.map((a) => a.authority);
    const mapped = mapAuthoritiesToPermissions(authorities);

    this._permissions.set(mapped);
  }

  restoreFromStorage() {
    const token = this.tokenStorage.getToken();
    if (!token) return;

    this.restore(token);
  }

  clear() {
    this.tokenStorage.clearToken();
    this._user.set(null);
    this._permissions.set([]);
  }
}
