import { Component, ViewChild, HostListener } from '@angular/core';
// Importamos solo los módulos que usa este componente, directamente desde Angular Material
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  
  // CLAVE: Definimos el componente como standalone
  standalone: true, 
  
  // CLAVE: Importamos todos los módulos necesarios AQUÍ, sin afectar otros archivos.
  imports: [
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSidenavModule,
    MatListModule,
    MatExpansionModule,
    MatDividerModule
  ]
})
export class HeaderComponent {
  
  @ViewChild('sidenav') sidenav!: MatSidenav;

  // Lógica de Responsividad y gestión del sidenav...
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    if (window.innerWidth > 960 && this.sidenav) {
      this.sidenav.close();
    }
  }

  constructor() { }

  closeSidenav() {
    if (this.sidenav) {
      this.sidenav.close();
    }
  }
}