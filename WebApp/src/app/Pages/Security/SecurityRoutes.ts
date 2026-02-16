import { Routes } from '@angular/router';
import { Permision } from './permision/permision';
import { Role } from './role/role';
import { User } from './user/user';
import { permissionGuard } from '../../core/auth/guards/permission.guard';
import { PERMISSIONS } from '../../core/auth/domain/authorization/permission-catalog';
import { Module } from './module/module';

export const SecurityRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'permision',
        component: Permision,
        canActivate: [permissionGuard([PERMISSIONS.SECURITY.PERMISSION_FIND_ALL])],
      },
      {
        path: 'module',
        component: Module,
        // canActivate: [permissionGuard([PERMISSIONS.SECURITY.MODULE_FIND_ALL])],
      },
      {
        path: 'role',
        component: Role,
        // canActivate: [permissionGuard([PERMISSIONS.SECURITY.ROLE_FIND_ALL])],
      },
      {
        path: 'user',
        component: User,
        // canActivate: [permissionGuard([PERMISSIONS.SECURITY.USER_FIND_ALL])],
      },
    ],
  },
];
