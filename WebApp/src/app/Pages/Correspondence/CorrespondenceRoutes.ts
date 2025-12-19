import { Routes } from '@angular/router';
import { Entries } from './entries/entries';
import { MyBox } from './my-box/my-box';
import { permissionGuard } from '../../core/auth/guards/permission.guard';
import { PERMISSIONS } from '../../core/constants/permissions';
import { Home } from './home/home';

export const CorrespondenceRoutes: Routes = [
  {
    path: '', component: Home,
    children: [
      { path: 'radication', component: Entries,canActivate: [permissionGuard([PERMISSIONS.CORRESPONDENCE.CORRESPONDENCE_FIND_ALL])], },
      { path: 'mybox', component: MyBox,canActivate: [permissionGuard([PERMISSIONS.CORRESPONDENCE.MYBOX_FIND_ALL])], }
    ]
  }
];
