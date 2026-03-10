import { Routes } from '@angular/router';
import { PERMISSIONS } from 'app/core/session/domain/authorization/permission-catalog';
import { permissionGuard } from 'app/core/session/guards/permission.guard';
import { EntriesStatusPage } from './presentation/pages/status/entries-status.page';
import { AreaMailboxPage } from './presentation/pages/area-mailbox/area-mailbox.page';
import { CorrespondenceListPage } from './presentation/pages/correspondence-list.page';

export const EntryRoutes: Routes = [
  {
    path: '',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    component: CorrespondenceListPage,
  },
  {
    path: 'area-mailbox',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    component: AreaMailboxPage,
  },
  {
    path: 'status/:status',
    canActivate: [permissionGuard],
    data: { permissions: [PERMISSIONS.CORRESPONDENCE.VIEW] },
    component: EntriesStatusPage,
  },
];
