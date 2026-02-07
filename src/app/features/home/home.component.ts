import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface Library {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
  version: string;
  status: 'stable' | 'beta' | 'alpha';
  badge?: string;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {
  libraries: Library[] = [
    {
      id: 'data-mask',
      name: 'Data Mask',
      description: 'Librería para enmascarar datos sensibles como números de teléfono, emails y cuentas bancarias.',
      icon: '🔐',
      features: [
        'Enmascaramiento de teléfonos',
        'Enmascaramiento de emails',
        'Enmascaramiento de cuentas bancarias',
        'Configuración global y personalizada',
        'Lightweight y performante'
      ],
      version: '1.0.0',
      status: 'stable',
      badge: 'Seguridad'
    }
  ];

  features: Feature[] = [
    {
      icon: '⚡',
      title: 'Rendimiento',
      description: 'Librerías optimizadas con tamaño mínimo y máxima eficiencia'
    },
    {
      icon: '🔒',
      title: 'Seguridad',
      description: 'Enfoque en protección de datos sensibles y mejores prácticas'
    },
    {
      icon: '📦',
      title: 'Modular',
      description: 'Usa solo lo que necesitas sin dependencias innecesarias'
    },
    {
      icon: '📚',
      title: 'Documentado',
      description: 'API clara con ejemplos completos y fáciles de seguir'
    },
    {
      icon: '✨',
      title: 'Moderno',
      description: 'Construido con Angular 19+ y TypeScript latest'
    },
    {
      icon: '🔄',
      title: 'Mantenido',
      description: 'Actualizaciones regulares y soporte activo de la comunidad'
    }
  ];

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.observeElements();
  }

  private observeElements(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // Observar elementos con animación
    const animatedElements = document.querySelectorAll(
      '.library-card, .feature-item, .section-header, .cta-section'
    );
    animatedElements.forEach((el) => observer.observe(el));
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  openLibraryDocs(libraryId: string): void {
    this.router.navigate(['/docs/library', libraryId]).then(() => {
      // Scroll to top of window
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
