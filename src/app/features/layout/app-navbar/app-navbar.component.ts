/**
 * App Navbar Component
 * Barra de navegación reutilizable
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  SearchDialogComponent,
  NavigationLinkComponent,
} from '../../../shared/components';
import { NavigationService } from '../../../core/services/navigation.service';
import { NAVIGATION_LINKS } from '../../../core/constants/navigation.constants';
import type { NavLink } from '../../../core/constants/navigation.constants';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, SearchDialogComponent, NavigationLinkComponent],
  template: `
    <nav class="navbar" aria-label="Main navigation">
      <div class="navbar-content">
        <!-- Logo -->
        <button class="logo" routerLink="/" [attr.aria-label]="'Go to home page'">
          <img src="assets/images/logo.png" alt="Fuego Logo" class="logo-image" />
          <span class="logo-text">fuego</span>
        </button>

        <!-- Search Component -->
        <app-search-dialog (navigate)="onSearchNavigate($event)"></app-search-dialog>

        <!-- Navigation Links -->
        <ul class="nav-links" role="menubar">
          <li role="none" *ngFor="let link of navLinks">
            <app-navigation-link
              [type]="link.type"
              [text]="link.text"
              [section]="link.section"
              [href]="link.href"
              [ariaLabel]="link.ariaLabel"
              (navigate)="onNavigationLink($event)"
            ></app-navigation-link>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        position: sticky;
        top: 0;
        z-index: 100;
        height: var(--navbar-height);
        background: var(--color-dark-bg);
        backdrop-filter: var(--backdrop-blur-md);
        border-bottom: 0.0625rem solid var(--color-dark-border);
        display: flex;
        align-items: center;
        transition: all var(--transition-normal);
        box-shadow: var(--shadow-xs);
      }

      .navbar-content {
        max-width: var(--max-width-content);
        margin: 0 auto;
        padding: 0 var(--spacing-lg);
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: var(--spacing-lg);
        width: 100%;
        height: 100%;
      }

      .logo {
        display: flex;
        align-items: center;
        gap: var(--spacing-xs);
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        flex-shrink: 0;
        transition: transform var(--transition-normal);
      }

      .logo:hover {
        transform: scale(1.02);
      }

      .logo-text {
        font-size: clamp(1rem, 4vw, 2rem);
        font-weight: 900;
        font-family: 'Outfit', 'Montserrat', sans-serif;
        letter-spacing: 0.01em;
        background: linear-gradient(
          135deg,
          var(--color-primary) 0%,
          var(--color-secondary) 50%,
          var(--color-primary) 100%
        );
        background-size: 200% 200%;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        transition: background-position var(--transition-normal);
      }

      .logo:hover .logo-text {
        background-position: right center;
      }

      .logo-image {
        width: clamp(2.5rem, 8vw, 3.5rem);
        height: clamp(2.5rem, 8vw, 3.5rem);
        object-fit: contain;
      }

      .nav-links {
        display: flex;
        gap: var(--spacing-lg);
        align-items: center;
        margin-left: auto;
      }
    `,
  ],
})
export class AppNavbarComponent implements OnInit {
  navLinks: NavLink[] = NAVIGATION_LINKS;

  constructor(private navigationService: NavigationService) {}

  ngOnInit(): void {
    // Inicialización si es necesaria
  }

  onSearchNavigate(sectionId: string): void {
    this.navigationService.scrollToSection(sectionId);
  }

  onNavigationLink(sectionId: string): void {
    this.navigationService.scrollToSection(sectionId);
  }
}
