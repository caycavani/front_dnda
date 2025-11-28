
import { Routes } from "@angular/router";
import { Country } from "./country/country";
import { Departament } from "./departament/departament";
import { Municipality } from "./municipality/municipality";
import { MainAdmin } from "./main-admin";

export default [
  { path: '', component: MainAdmin },
   
  { path: 'Departament', component: Departament },
  { path: 'Municipality', component: Municipality }, 
] as Routes;
