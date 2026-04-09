import { Routes } from '@angular/router';
import { permissionGuard } from 'app/core/session/guards/permission.guard';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';

export const MyMailboxRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.MY_MAILBOX] },
    loadComponent: () =>
      import('./presentation/pages/my-mailbox.page').then((m) => m.MyMailboxPage),
  },
];
