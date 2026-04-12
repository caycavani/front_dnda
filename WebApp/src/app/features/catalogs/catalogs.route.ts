import { Routes } from '@angular/router';

export const CatalogsRoutes: Routes = [
  {
    path: 'countries',
    loadChildren: () =>
      import('./country/country.routes').then((m) => m.CountryRoutes),
  },
];
