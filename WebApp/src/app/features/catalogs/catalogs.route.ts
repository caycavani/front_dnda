import { Routes } from '@angular/router';

export const CatalogsRoutes: Routes = [
  {
    path: 'countries',
    loadChildren: () =>
      import('./country/country.routes').then((m) => m.CountryRoutes),
  },
  {
    path: 'departaments',
    loadChildren: () =>
      import('./departament/departament.routes').then((m) => m.DepartamentRoutes),
  },
  {
    path: 'municipalities',
    loadChildren: () =>
      import('./municipality/municipality.routes').then((m) => m.MunicipalityRoutes),
  },
];
