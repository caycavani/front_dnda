import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthFacade } from '../application/auth.facade';
import { PermissionService } from '../domain/services/permission.service';

export const permissionGuard = (requiredPermissions: string[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthFacade);
    const permission = inject(PermissionService);
    const router = inject(Router);

    if (!auth.isAuthenticated()) {
      return router.parseUrl('/login');
    }

    if (permission.hasAny(requiredPermissions)) {
      return true;
    }

    return router.parseUrl('/unauthorized');
  };
};
