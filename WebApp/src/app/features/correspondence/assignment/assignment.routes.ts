import { Routes } from '@angular/router';
import { permissionGuard } from 'app/core/session/guards/permission.guard';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';

export const AssignmentRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.AREA_DISPATCH] },
    loadComponent: () =>
      import('./presentation/pages/assignment.page').then((m) => m.AssignmentPage),
  },
];
