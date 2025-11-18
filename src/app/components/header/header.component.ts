import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  menuOpen = false;

  submenus = {
    areas: false,
    servicios: false,
    quienes: false,
    blog: false
  };

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  toggleSubmenu(name: 'areas' | 'servicios' | 'quienes' | 'blog') {
    this.submenus[name] = !this.submenus[name];
  }
}
