import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  SectionHeaderComponent,
  FeatureCardComponent,
  LibraryCardComponent,
  ButtonComponent,
} from '../../shared/components';
import {
  NavigationService,
  ScrollAnimationService,
} from '../../core/services';
import type { Library, Feature } from '../../core/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    SectionHeaderComponent,
    FeatureCardComponent,
    LibraryCardComponent,
    ButtonComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  libraries: Library[] = [
    {
      id: 'data-mask',
      name: 'Data Mask',
      description:
        'Secure masking for sensitive data types. Supports phone numbers, emails, bank accounts, documents, credit cards, and more.',
      icon: '🔐',
      features: [
        'Phone & email masking',
        'Bank accounts & documents',
        'Credit cards & IP addresses',
        'Custom configuration',
        'Pipe & Service API',
        'Production-ready',
      ],
      version: '1.0.0',
      status: 'stable',
    },
  ];

  features: Feature[] = [
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Optimized and lightweight with minimal footprint',
    },
    {
      icon: '🔒',
      title: 'Security First',
      description: 'Built with data protection and best practices',
    },
    {
      icon: '📦',
      title: 'Modular',
      description: 'Use only what you need, no bloat',
    },
  ];

  constructor(
    private router: Router,
    private navigationService: NavigationService,
    private scrollAnimationService: ScrollAnimationService
  ) {}

  ngAfterViewInit(): void {
    this.ensureVideoLoop();
    this.observeElements();
  }

  ngOnDestroy(): void {
    this.scrollAnimationService.unobserveAll();
  }

  /**
   * Asegurar que el video se reproduce en loop
   */
  private ensureVideoLoop(): void {
    const video = document.querySelector('.hero-video') as HTMLVideoElement;
    if (video) {
      video.loop = true;
      video.muted = true;
      video.play().catch(() => {
        // Autoplay puede ser bloqueado por el navegador
      });
    }
  }

  /**
   * Observar elementos para animaciones en scroll
   */
  private observeElements(): void {
    this.scrollAnimationService.observeElements(
      '.library-card, .feature-item, .section-header, .cta-section'
    );
  }

  /**
   * Desplazar a una sección
   */
  scrollToSection(sectionId: string): void {
    this.navigationService.scrollToSection(sectionId);
  }

  /**
   * Abrir documentación de una librería
   */
  openLibraryDocs(libraryId: string): void {
    this.navigationService.navigateTo(`/docs/library/${libraryId}`);
  }
}
