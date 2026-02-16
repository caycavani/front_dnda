import { Routes } from '@angular/router';
import { Entries } from './entries/entries';
import { MyBox } from './my-box/my-box';
import { permissionGuard } from '../../core/auth/guards/permission.guard';
import { PERMISSIONS } from '../../core/auth/domain/authorization/permission-catalog';
import { AreaMailbox } from './areaMailbox/area-mailbox';
import { EntriesStatus } from './entriesActive/entries-status';

export const CorrespondenceRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'radication',
        component: Entries,
        // canActivate: [permissionGuard([PERMISSIONS.CORRESPONDENCE.CORRESPONDENCE_FIND_ALL])],
      },
      {
        path: 'area-mail-box',
        component: AreaMailbox,
        // canActivate: [permissionGuard([PERMISSIONS.CORRESPONDENCE.CORRESPONDENCE_FIND_ALL])],
      },
      {
        path: 'entries/:status',
        component: EntriesStatus,
        // canActivate: [permissionGuard([PERMISSIONS.CORRESPONDENCE.CORRESPONDENCE_FIND_ALL])],
      },
    ],
  },
];
