import { Routes } from '@angular/router';

export const MunicipalityRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/pages/municipality-list.page').then(
        (m) => m.MunicipalityListPage,
      ),
  },
];
