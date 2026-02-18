import { Routes } from '@angular/router';
import { Login } from './Pages/Auth/login/login';
import { WorkSpace } from './shared/ui/layout/app-shell/app-shell.layout';
import { NotFound } from './shared/ui/layout/not-found/not-found';
import { Register } from './Pages/Auth/register/register';
import { ForgotPassword } from './Pages/Auth/Password/forgot-password/forgot-password';
import { ResetPassword } from './Pages/Auth/Password/reset-password/reset-password';
import { Dashboard } from './Pages/Shared/dashboard/dashboard';
import { EntriesStatus } from './Pages/Correspondence/entriesActive/entries-status';
import { authGuard } from './core/auth/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'reset-password', component: ResetPassword },
  { path: 'not-found', component: NotFound },

  {
    path: 'DNDA',
    component: WorkSpace,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'Dashboard', pathMatch: 'full' },

      { path: 'Dashboard', component: Dashboard },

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

  { path: '**', redirectTo: 'not-found' },
];
