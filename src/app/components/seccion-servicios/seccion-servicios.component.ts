import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface Servicio {
  tipo: string;
  nombre: string;
  imagen: string;
}

@Component({
  selector: 'app-seccion-servicios',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './seccion-servicios.component.html',
  styleUrls: ['./seccion-servicios.component.css']
})
export class SeccionServiciosComponent {

  // ✔ pestaña seleccionada por defecto
  tabActiva: string = 'bancarios';

  // ✔ todos los servicios
  servicios: Servicio[] = [
    // --- BANCARIOS ---
    { tipo: 'bancarios', nombre: 'Tarjetas Revolving', imagen: 'assets/foto3.png' },
    { tipo: 'bancarios', nombre: 'Cláusula Suelo', imagen: 'assets/foto1.png'},
    { tipo: 'bancarios', nombre: 'IRPH', imagen: 'assets/foto2.png' },
    { tipo: 'bancarios', nombre: 'Tarjetas Revolving', imagen: 'assets/foto3.png' },
    { tipo: 'bancarios', nombre: 'Cláusula Suelo', imagen: 'assets/foto1.png'},
    { tipo: 'bancarios', nombre: 'IRPH', imagen: 'assets/foto2.png' },

    // --- RECLAMACIONES ---
    { tipo: 'reclamaciones', nombre: 'Vuelos cancelados', imagen: 'assets/foto1.png' },
    { tipo: 'reclamaciones', nombre: 'Productos defectuosos', imagen: 'assets/foto3.png' },
    { tipo: 'reclamaciones', nombre: 'Vuelos cancelados', imagen: 'assets/foto1.png' },
    { tipo: 'reclamaciones', nombre: 'Productos defectuosos', imagen: 'assets/foto3.png' },

    // --- LABORAL ---
    { tipo: 'laboral', nombre: 'Despidos', imagen: 'assets/foto1.png'},
    { tipo: 'laboral', nombre: 'Acoso laboral', imagen: 'assets/foto2.png' },
    { tipo: 'laboral', nombre: 'Impagos', imagen: 'assets/foto3.png' },
    { tipo: 'laboral', nombre: 'Despidos', imagen: 'assets/foto1.png'},
    { tipo: 'laboral', nombre: 'Acoso laboral', imagen: 'assets/foto2.png' },

    // --- CIVIL ---
    { tipo: 'civil', nombre: 'Contratos', imagen: 'assets/foto1.png' },
    { tipo: 'civil', nombre: 'Arrendamientos', imagen: 'assets/foto2.png' },
    { tipo: 'civil', nombre: 'Herencias', imagen: 'assets/foto3.png'},
  ];

  constructor(private router: Router) {}

  seleccionar(tab: string) {
    this.tabActiva = tab;
  }

  irA(ruta: string) {
    this.router.navigate([ruta]);
  }

  // ✔ devuelve los servicios según el botón seleccionado
  obtenerServiciosFiltrados() {
    return this.servicios.filter(s => s.tipo === this.tabActiva);
  }
}
