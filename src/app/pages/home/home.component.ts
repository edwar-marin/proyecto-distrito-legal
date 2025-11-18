import { Component } from '@angular/core';
import { SeccionServiciosComponent } from '../../components/seccion-servicios/seccion-servicios.component';
import { SeccionNewsletterComponent } from '../../components/seccion-newsletter/seccion-newsletter.component';
import { SeccionRedessocialesComponent } from '../../components/seccion-redessociales/seccion-redessociales.component'; 
import { SeccionClientesComponent } from '../../components/seccion-clientes/seccion-clientes.component';
import { SeccionNoticiasComponent } from '../../components/seccion-noticias/seccion-noticias.component';
import { SeccionResultadosComponent } from '../../components/seccion-resultados/seccion-resultados.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    SeccionServiciosComponent,
    SeccionNewsletterComponent,
    SeccionRedessocialesComponent,
    SeccionClientesComponent,
    SeccionNoticiasComponent,
    SeccionResultadosComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
