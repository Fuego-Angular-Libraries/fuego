/**
 * Layout Container Component
 * Componente raíz que contiene navbar, main content y footer
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppNavbarComponent } from './app-navbar/app-navbar.component';
import { AppFooterComponent } from './app-footer/app-footer.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, AppNavbarComponent, AppFooterComponent],
  template: `
    <div class="layout-container">
      <!-- Navbar -->
      <app-navbar></app-navbar>

      <!-- Main Content -->
      <main class="layout-main">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <app-footer></app-footer>
    </div>
  `,
  styles: [
    `
      .layout-container {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
        background-color: var(--color-dark-bg);
      }

      .layout-main {
        flex: 1;
      }
    `,
  ],
})
export class LayoutComponent {}
