import { Routes } from '@angular/router';

export const CorrespondeceRoutes: Routes = [
  {
    path: 'entries',
    loadChildren: () => import('./entries/entry.routes').then((m) => m.EntryRoutes),
  }
];
