import { inject, Injectable } from '@angular/core';
import { SessionService } from './session.service';
import { Permission } from '../domain/authorization/permission.model';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  private readonly session = inject(SessionService);

  has(permission: Permission): boolean {
    return this.session.permissions().includes(permission);
  }

  hasAny(permissions: Permission[]): boolean {
    const userPermissions = this.session.permissions();
    return permissions.some((p) => userPermissions.includes(p));
  }
}
