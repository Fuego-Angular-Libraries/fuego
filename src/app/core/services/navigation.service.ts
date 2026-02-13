/**
 * Navigation Service
 * Maneja la lógica de navegación y scroll
 */

import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  constructor(private router: Router) {}

  /**
   * Scroll suave a una sección por ID
   */
  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /**
   * Navegar a una ruta y scroll opcional
   */
  navigateTo(route: string, scrollTo?: string): void {
    this.router.navigate([route]).then(() => {
      if (scrollTo) {
        // Esperar a que las vistas se rendericen
        setTimeout(() => {
          this.scrollToSection(scrollTo);
        }, 100);
      }
    });
  }

  /**
   * Abrir enlace externo
   */
  openExternal(url: string, target: '_blank' | '_self' = '_blank'): void {
    window.open(url, target);
  }
}
