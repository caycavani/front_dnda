import { inject, Injectable } from '@angular/core';
import { SessionService } from '../../session/session.service';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  private session = inject(SessionService);

  has(permission: string): boolean {
    return this.session.user()?.authorities.includes(permission) ?? false;
  }

  hasAny(permissions: string[]): boolean {
    const user = this.session.user();
    if (!user) return false;
    return permissions.some((p) => user.authorities.includes(p));
  }
}
