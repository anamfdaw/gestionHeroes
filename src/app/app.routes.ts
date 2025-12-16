import { Routes } from '@angular/router';
import { Heroes } from '../heroes/heroes';
import { Dashboard } from '../dashboard/dashboard';
import { HeroeDetalle }  from '../heroe-detalle/heroe-detalle';

export const routes: Routes = [
    { path: 'heroes', component: Heroes },
    { path: 'dashboard', component: Dashboard },
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: 'detalle/:id', component: HeroeDetalle, data: { prerender: false } } // opción
  ];
  

  

