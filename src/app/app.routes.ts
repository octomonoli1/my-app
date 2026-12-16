import { Routes } from '@angular/router';
import { Main } from '../components/main/main';
import { Servicios } from '../components/servicios/servicios';
import { Acercade } from '../components/acercade/acercade';

export const routes: Routes = [
    {path:'', component: Main},
    {path:'servicios', component: Servicios},
    {path:'acercade', component: Acercade},
    {path:'**', redirectTo: ''},
];
