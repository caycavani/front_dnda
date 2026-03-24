import { Routes } from '@angular/router';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { permissionGuard } from 'app/core/session/guards/permission.guard';

export const PermissionRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.SECURITY.VIEW_PERMISSIONS] },
    loadComponent: () => import('./presentation/pages/permision').then((m) => m.Permision),
  },
];
