import { Routes } from '@angular/router';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { permissionGuard } from 'app/core/session/guards/permission.guard';

export const EntryRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    loadComponent: () => import('./presentation/pages/correspondence-list.page').then((m) => m.CorrespondenceListPage),
  },
];
