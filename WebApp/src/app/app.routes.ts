import { Routes } from '@angular/router';
import { NotFound } from './shared/ui/layout/not-found/not-found';
import { sessionGuard } from './core/session/guards/session.guard';
import { LoginPage } from './features/identity/login/presentation/pages/login.page';
import { Dashboard } from './features/correspondence/dashboard/domain/entities/dashboard';
import { PasswordResetRequestPage } from './features/identity/password-reset-request/presentation/pages/password-reset-request.page';
import { PasswordResetConfirmPage } from './features/identity/password-reset-confirm/presentation/pages/password-reset-confirm.page';
import { DashboardPage } from './features/correspondence/dashboard/presentation/pages/dashboard.page';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginPage },
  { path: 'forgot-password', component: PasswordResetRequestPage },
  { path: 'reset-password', component: PasswordResetConfirmPage },
  { path: 'not-found', component: NotFound },

  {
    path: 'DNDA',
    component: DashboardPage,
    canActivate: [sessionGuard],
    children: [
      { path: '', redirectTo: 'Dashboard', pathMatch: 'full' },

      { path: 'Dashboard', component: Dashboard },

      // {
      //   path: 'Admin',
      //   loadChildren: () => import('./Pages/Admin/AdminRoutes').then((m) => m.AdminRoutes),
      // },
      // {
      //   path: 'Correspondence',
      //   loadChildren: () =>
      //     import('./Pages/Correspondence/CorrespondenceRoutes').then((m) => m.CorrespondenceRoutes),
      // },
      // {
      //   path: 'Secure',
      //   loadChildren: () => import('./Pages/Security/SecurityRoutes').then((m) => m.SecurityRoutes),
      // },
    ],
  },

  { path: '**', redirectTo: 'not-found' },
];
