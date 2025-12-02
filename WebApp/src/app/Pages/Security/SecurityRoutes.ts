import { Routes } from '@angular/router';
import { Permision } from './permision/permision';
import { Role } from './role/role';
import { Module } from './module/module';
import { User } from './user/user';


export const SecurityRoutes: Routes = [
  {
    path: '',
    children: [
      { path: 'permision', component: Permision },
      { path: 'module', component: Module },
      { path: 'role', component: Role },
      { path: 'user', component: User },
    ]
  }
];
