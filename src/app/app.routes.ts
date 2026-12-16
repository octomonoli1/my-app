import { Routes } from '@angular/router';
import { Main } from '../components/main/main';
import { Servicios } from '../components/servicios/servicios';
import { Acercade } from '../components/acercade/acercade';
import { Notfound } from '../components/notfound/notfound';

/** El orden importa */
export const routes: Routes = [
    {path:'', component: Main},
    {path:'home', redirectTo: ''},
    {path:'servicios', component: Servicios},
    {path:'acercade', component: Acercade},
    {path:'**', component: Notfound},
];
