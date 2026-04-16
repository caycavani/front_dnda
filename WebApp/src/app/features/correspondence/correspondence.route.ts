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
    path: 'mi-bandeja',
    loadChildren: () =>
      import('./my-mailbox/my-mailbox.routes').then((m) => m.MyMailboxRoutes),
  },
  {
    path: 'inbox',
    loadChildren: () =>
      import('./inbox/inbox.routes').then((m) => m.InboxRoutes),
  },
  // reparto-externo eliminado — la transferencia externa se maneja desde mi-bandeja
  // según permiso COREXTDISP. Ver external-transfer-dialog en my-mailbox/
];
