import { Routes } from '@angular/router';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { permissionGuard } from 'app/core/session/guards/permission.guard';

export const SecurityRoutes: Routes = [
  {
    path: 'Users',
    loadChildren: () => import('./user/user.routes').then((m) => m.UserRoutes),
  },
  //   {
  //     path: 'Roles',
  //     loadChildren: () => import('./role/role.routes').then((m) => m.RoleRoutes),
  //   },
  //   {
  //     path: 'Modules',
  //     loadChildren: () => import('./module/module.routes').then((m) => m.ModuleRoutes),
  //   },
  //   {
  //     path: 'Permissions',
  //     loadChildren: () => import('./permission/permission.routes').then((m) => m.PermissionRoutes),
  //   },
];
