import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { AuthFacade } from '../application/auth.facade';

export const authGuard = (_route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const auth = inject(AuthFacade);
  const router = inject(Router);

  const url = state?.url ?? '';
  const publicRoutes = ['/login', '/register'];

  if (publicRoutes.includes(url)) return true;

  if (!auth.isAuthenticated()) {
    return router.parseUrl('/login');
  }

  return true;
};
