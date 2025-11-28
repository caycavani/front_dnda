import { Routes } from '@angular/router';

export const routes: Routes  = [
  {
    path: '',
    loadComponent: () => import("./Pages/Auth/login/login").then(x => x.Login)
  },
  {
    path: 'Admin',
    loadChildren: () => import("./Pages/Admin/AdminRoutes").then(m => m.default)
  },
];
