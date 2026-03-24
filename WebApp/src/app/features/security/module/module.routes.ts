import { Routes } from '@angular/router';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { permissionGuard } from 'app/core/session/guards/permission.guard';

export const ModuleRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.SECURITY.VIEW_MODULES] },
    loadComponent: () => import('./presentation/pages/module-list.page').then((m) => m.ModuleListPage),
  },
];
