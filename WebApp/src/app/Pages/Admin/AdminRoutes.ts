import { Routes } from '@angular/router';
import { Country } from './country/country';
import { Departament } from './departament/departament';
import { Municipality } from './municipality/municipality';

export const AdminRoutes: Routes = [
  {
    path: '',
    children: [
      { path: 'country', component: Country },
      { path: 'departament', component: Departament },
      { path: 'municipality', component: Municipality }
    ]
  }
];
