import { Routes } from '@angular/router';
import { Permision } from './permision/permision';
//import { Role } from './role/Role';
//import { Module } from './module/Module';
 // import { User } from './user/User';


export const SecurityRoutes: Routes = [
  {
    path: '',
    children: [
      { path: 'permision', component: Permision },
      //{ path: 'module', component: Module },
      //{ path: 'role', component: Role },
      // { path: 'user', component: User }, 
    ]
  }
];
