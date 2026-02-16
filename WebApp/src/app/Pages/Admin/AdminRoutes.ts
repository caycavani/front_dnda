import { Routes } from '@angular/router';
import { Country } from './country/country';
import { Departament } from './departament/departament';
import { Municipality } from './municipality/municipality';
import { permissionGuard } from '../../core/auth/guards/permission.guard';
import { PERMISSIONS } from '../../core/auth/domain/authorization/permission-catalog';

export const AdminRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'country',
        component: Country,
        canActivate: [permissionGuard],
        data: {
          permissions: [PERMISSIONS.ADMIN.VIEW_COUNTRIES],
          menu: { label: 'Países', icon: 'fa fa-flag' },
        },
      },
      {
        path: 'departament',
        component: Departament,
        canActivate: [permissionGuard],
        data: {
          permissions: [PERMISSIONS.ADMIN.VIEW_DEPARTMENTS],
          menu: { label: 'Departamentos', icon: 'fa fa-map' },
        },
      },
      {
        path: 'municipality',
        component: Municipality,
        canActivate: [permissionGuard],
        data: {
          permissions: [PERMISSIONS.ADMIN.VIEW_MUNICIPALITIES],
          menu: { label: 'Municipios', icon: 'fa fa-building' },
        },
      },
    ],
  },
];
