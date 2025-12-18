import { Routes } from '@angular/router';
import { Country } from './country/country';
import { Departament } from './departament/departament';
import { Municipality } from './municipality/municipality';
import { permissionGuard } from '../../core/auth/guards/permission.guard';
import { PERMISSIONS } from '../../core/constants/permissions';

export const AdminRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'country',
        component: Country,
        // canActivate: [permissionGuard([PERMISSIONS.ADMIN.COUNTRY_FIND_ALL])],
      },
      {
        path: 'departament',
        component: Departament,
        // canActivate: [permissionGuard([PERMISSIONS.ADMIN.DEPARTAMENT_FIND_ALL])],
      },
      {
        path: 'municipality',
        component: Municipality,
        // canActivate: [permissionGuard([PERMISSIONS.ADMIN.MUNICIPALITY_FIND_ALL])],
      },
    ],
  },
];
