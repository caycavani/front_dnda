import { Routes } from '@angular/router';
import { permissionGuard } from 'app/core/session/guards/permission.guard';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';

export const ValidationRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VALIDATE] },
    loadComponent: () =>
      import('./presentation/pages/validation.page').then((m) => m.ValidationPage),
  },
];
