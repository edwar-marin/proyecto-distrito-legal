import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DerechoBancarioComponent } from './pages/derecho-bancario/derecho-bancario.component';
import { SegundaOportunidadComponent } from './pages/segunda-oportunidad/segunda-oportunidad.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // ruta principal
  { path: 'derecho-bancario', component: DerechoBancarioComponent },
  { path: 'segunda-oportunidad', component: SegundaOportunidadComponent},

  // opcional: si la ruta no existe, redirige al home
  { path: '**', redirectTo: '' }
];
