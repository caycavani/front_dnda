import { Routes } from '@angular/router';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { permissionGuard } from 'app/core/session/guards/permission.guard';
import { EmailInboxPage } from './presentation/pages/email-inbox.page';

export const InboxRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    component: EmailInboxPage,
  },
];
