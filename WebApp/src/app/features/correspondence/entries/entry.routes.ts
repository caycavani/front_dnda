import { Routes } from '@angular/router';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { permissionGuard } from 'app/core/session/guards/permission.guard';

export const EntryRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    loadComponent: () =>
      import('./presentation/pages/correspondence-list.page').then((m) => m.CorrespondenceListPage),
  },
  {
    path: 'area-mailbox',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    loadComponent: () =>
      import('./presentation/pages/area-mailbox/area-mailbox.page').then((m) => m.AreaMailboxPage),
  },
  {
    path: 'status',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    loadComponent: () =>
      import('./presentation/pages/status/entries-status.page').then((m) => m.EntriesStatusPage),
  },
];
