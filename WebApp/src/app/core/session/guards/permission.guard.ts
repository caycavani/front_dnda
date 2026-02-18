import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PermissionService } from '../application/permission.service';
import { SessionFacade } from '../application/session.facade';

export const permissionGuard: CanActivateFn = (route) => {
  const auth = inject(SessionFacade);
  const permissionService = inject(PermissionService);
  const router = inject(Router);

  if (!auth.isAuthenticated()) {
    return router.parseUrl('/login');
  }

  const required = route.data?.['permissions'] as string[] | undefined;

  if (!required || required.length === 0) {
    return true;
  }

  return permissionService.hasAny(required) ? true : router.parseUrl('/unauthorized');
};
