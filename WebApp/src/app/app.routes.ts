import { Routes } from '@angular/router';
import { NotFound } from './shared/ui/layout/not-found/not-found';
import { sessionGuard } from './core/session/guards/session.guard';
import { LoginPage } from './features/identity/login/presentation/pages/login.page';
import { PasswordResetRequestPage } from './features/identity/password-reset-request/presentation/pages/password-reset-request.page';
import { PasswordResetConfirmPage } from './features/identity/password-reset-confirm/presentation/pages/password-reset-confirm.page';
import { DashboardPage } from './features/correspondence/dashboard/presentation/pages/dashboard.page';
import { AppShellComponent } from './shell/layout/app-shell/app-shell.layout';
import { Forbidden } from './shared/ui/layout/forbidden/forbidden';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginPage },
  { path: 'forgot-password', component: PasswordResetRequestPage },
  { path: 'reset-password', component: PasswordResetConfirmPage },
  { path: 'not-found', component: NotFound },
  { path: 'unauthorized', component: Forbidden },

  {
    path: 'DNDA',
    component: AppShellComponent,
    canActivate: [sessionGuard],
    children: [
      { path: '', redirectTo: 'Dashboard', pathMatch: 'full' },

      { path: 'Dashboard', component: DashboardPage },

      {
        path: 'Security',
        loadChildren: () =>
          import('./features/security/security.routes').then((m) => m.SecurityRoutes),
      },

      {
        path: 'Correspondence',
        loadChildren: () =>
          import('./features/correspondence/correspondence.route').then(
            (m) => m.CorrespondenceRoutes,
          ),
      },

      {
        path: 'Catalogs',
        loadChildren: () =>
          import('./features/catalogs/catalogs.route').then((m) => m.CatalogsRoutes),
      },
    ],
  },

  { path: '**', redirectTo: 'not-found' },
];
