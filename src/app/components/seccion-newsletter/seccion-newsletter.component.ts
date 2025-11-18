import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seccion-newsletter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './seccion-newsletter.component.html',
  styleUrls: ['./seccion-newsletter.component.css']
})
export class SeccionNewsletterComponent {

  email: string = '';
  aceptaPoliticas: boolean = false;   // ⬅️ ESTA ES LA QUE FALTABA

  suscribirse() {

    if (!this.email) {
      alert('Por favor ingresa tu correo electrónico.');
      return;
    }

    if (!this.aceptaPoliticas) {
      alert('Debes aceptar las políticas de privacidad para continuar.');
      return;
    }

    alert('¡Gracias por suscribirte! ' + this.email);

    this.email = '';
    this.aceptaPoliticas = false;
  }
}
