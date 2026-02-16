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
        canActivate: [permissionGuard],
        data: {
          permissions: [PERMISSIONS.SECURITY.VIEW_PERMISSIONS],
          menu: { label: 'Permisos', icon: 'fa fa-key' },
        },
      },
      {
        path: 'module',
        component: Module,
        canActivate: [permissionGuard],
        data: {
          permissions: [PERMISSIONS.SECURITY.VIEW_MODULES],
          menu: { label: 'Módulos', icon: 'fa fa-cubes' },
        },
      },
      {
        path: 'role',
        component: Role,
        canActivate: [permissionGuard],
        data: {
          permissions: [PERMISSIONS.SECURITY.VIEW_ROLES],
          menu: { label: 'Roles', icon: 'fa fa-users-cog' },
        },
      },
      {
        path: 'user',
        component: User,
        canActivate: [permissionGuard],
        data: {
          permissions: [PERMISSIONS.SECURITY.VIEW_USERS],
          menu: { label: 'Usuarios', icon: 'fa fa-user' },
        },
      },
    ],
  },
];
