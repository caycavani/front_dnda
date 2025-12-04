import { Routes } from '@angular/router';
import { Login } from './Pages/Auth/login/login';
import { WorkSpace } from './Pages/Shared/work-space/work-space';
import { authGuard } from './core/auth/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Login },

  {
    path: 'DNDA',
    component: WorkSpace,
    canActivate: [authGuard],
    children: [
      {
        path: 'Admin',
        loadChildren: () => import('./Pages/Admin/AdminRoutes').then((m) => m.AdminRoutes),
      },
      {
        path: 'Correspondence',
        loadChildren: () =>
          import('./Pages/Correspondence/CorrespondenceRoutes').then((m) => m.CorrespondenceRoutes),
      },
      {
        path: 'Secure',
        loadChildren: () => import('./Pages/Security/SecurityRoutes').then((m) => m.SecurityRoutes),
      },
    ],
  },

  // Cualquier ruta no existente
  // { path: '**', redirectTo: '' }
];
