import { Routes } from '@angular/router';

export const CorrespondeceRoutes: Routes = [
  {
    path: 'entries',
    loadChildren: () => import('./entries/entry.routes').then((m) => m.EntryRoutes),
  },
  // {
  //   path: 'validation',
  //   loadChildren: () =>
  //     import('./validation/validation.routes').then((m) => m.ValidationRoutes),
  // },
  // {
  //   path: 'assignment',
  //   loadChildren: () =>
  //     import('./assignment/assignment.routes').then((m) => m.AssignmentRoutes),
  // },
];
