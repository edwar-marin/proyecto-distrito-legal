import { Component } from '@angular/core';
import { SeccionClientesComponent } from '../../components/seccion-clientes/seccion-clientes.component';
import { SeccionResultadosComponent } from '../../components/seccion-resultados/seccion-resultados.component';
import { SeccionNoticiasComponent } from '../../components/seccion-noticias/seccion-noticias.component';

@Component({
  selector: 'app-segunda-oportunidad',
  imports: [
    SeccionClientesComponent,
    SeccionResultadosComponent,
    SeccionNoticiasComponent
  ],
  templateUrl: './segunda-oportunidad.component.html',
  styleUrl: './segunda-oportunidad.component.css'
})
export class SegundaOportunidadComponent {
  
}


