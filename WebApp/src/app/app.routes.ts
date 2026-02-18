import { Routes } from '@angular/router';
import { WorkSpace } from './shared/ui/layout/app-shell/app-shell.layout';
import { NotFound } from './shared/ui/layout/not-found/not-found';
import { ResetPassword } from './Pages/Auth/Password/reset-password/reset-password';
import { Dashboard } from './Pages/Shared/dashboard/dashboard';
import { sessionGuard } from './core/session/guards/session.guard';
import { LoginPage } from './features/identity/login/presentation/pages/login.page';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginPage },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'reset-password', component: ResetPassword },
  { path: 'not-found', component: NotFound },

  {
    path: 'DNDA',
    component: WorkSpace,
    canActivate: [sessionGuard],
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
