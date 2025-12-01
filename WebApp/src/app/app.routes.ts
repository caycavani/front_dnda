import { Routes } from '@angular/router'; 
import { Login } from './Pages/Auth/login/login';

export const routes: Routes = [

   { path: '', component: Login },

  {  path: 'admin', loadChildren: () =>import('./Pages/Admin/AdminRoutes').then(m => m.AdminRoutes) },
  {  path: 'correspondence', loadChildren: () => import('./Pages/Correspondence/CorrespondenceRoutes') .then(m => m.CorrespondenceRoutes) }


];
