import { Routes } from '@angular/router';
import { Login } from './Pages/Auth/login/login';
import { WorkSpace } from './Pages/Shared/work-space/work-space';

export const routes: Routes = [

  // Página principal -> login
  { path: '', component: Login },

  // Rutas que usan WorkSpace como layout
  {
    path: '',
    component: WorkSpace,
    children: [

      {
        path: 'Admin',
        loadChildren: () =>
          import('./Pages/Admin/AdminRoutes')
            .then(m => m.AdminRoutes)
      },

      {
        path: 'Corre',
        loadChildren: () =>
          import('./Pages/Correspondence/CorrespondenceRoutes')
            .then(m => m.CorrespondenceRoutes)
      }

    ]
  },

  // Cualquier ruta no existente
  // { path: '**', redirectTo: '' }
];
