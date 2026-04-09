import { Routes } from '@angular/router';

export const ValidationRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/pages/validation.page').then((m) => m.ValidationPage),
  },
];
