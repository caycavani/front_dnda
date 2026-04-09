import { Routes } from '@angular/router';

export const AssignmentRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/pages/assignment.page').then((m) => m.AssignmentPage),
  },
];
