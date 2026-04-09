import { Routes } from '@angular/router';

export const MyMailboxRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/pages/my-mailbox.page').then((m) => m.MyMailboxPage),
  },
];
