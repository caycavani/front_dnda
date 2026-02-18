import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { SessionFacade } from '../application/session.facade';

export const sessionGuard = (_route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const auth = inject(SessionFacade);
  const router = inject(Router);

  const url = state?.url ?? '';
  const publicRoutes = ['/login', '/register'];

  if (publicRoutes.includes(url)) return true;

  if (!auth.isAuthenticated()) {
    return router.parseUrl('/login');
  }

  return true;
};
