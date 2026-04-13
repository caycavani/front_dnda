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
    path: 'assignment',
    loadChildren: () =>
      import('./assignment/assignment.routes').then((m) => m.AssignmentRoutes),
  },
  {
    path: 'my-mailbox',
    loadChildren: () =>
      import('./my-mailbox/my-mailbox.routes').then((m) => m.MyMailboxRoutes),
  },
  {
    path: 'inbox',
    loadChildren: () =>
      import('./inbox/inbox.routes').then((m) => m.InboxRoutes),
  },
];
