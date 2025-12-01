
import { Routes } from "@angular/router"; 
import { Entries } from "./entries/entries";
import { MyBox } from "./my-box/my-box";

export const CorrespondenceRoutes: Routes = [
  {
    path: '',
    children: [
      { path: 'entries', component: Entries },
      { path: 'mybox', component: MyBox }
    ]
  }
];