import { Component } from '@angular/core';

import { SeccionServiciosComponent } from '../../components/seccion-servicios/seccion-servicios.component';
import { SeccionClientesComponent } from '../../components/seccion-clientes/seccion-clientes.component';
import { SeccionResultadosComponent } from '../../components/seccion-resultados/seccion-resultados.component';


@Component({
  selector: 'app-derecho-bancario',
  imports: [
    SeccionClientesComponent,
    SeccionResultadosComponent,
    SeccionServiciosComponent
  ],
  templateUrl: './derecho-bancario.component.html',
  styleUrl: './derecho-bancario.component.css'
})
export class DerechoBancarioComponent {

}
