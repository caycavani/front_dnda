import { Routes } from '@angular/router';

export const CorrespondenceRoutes: Routes = [
  {
    path: 'entries',
    loadChildren: () => import('./entries/entry.routes').then((m) => m.EntryRoutes),
  },
  {
    path: 'validation',
    loadChildren: () =>
      import('./validation/validation.routes').then((m) => m.ValidationRoutes),
  },
  {
    path: 'reparto-area',
    loadChildren: () =>
      import('./assignment/assignment.routes').then((m) => m.AssignmentRoutes),
  },
  {
    path: 'mi-bandeja',
    loadChildren: () =>
      import('./my-mailbox/my-mailbox.routes').then((m) => m.MyMailboxRoutes),
  },
  {
    path: 'inbox',
    loadChildren: () =>
      import('./inbox/inbox.routes').then((m) => m.InboxRoutes),
  },
  // TODO: Prioridad 8 — conectar external-dispatch.routes cuando se implemente el feature
  // {
  //   path: 'reparto-externo',
  //   loadChildren: () =>
  //     import('./external-dispatch/external-dispatch.routes').then((m) => m.ExternalDispatchRoutes),
  // },
];
