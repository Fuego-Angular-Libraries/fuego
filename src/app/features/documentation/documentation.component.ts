/**
 * Documentation Feature Component
 * Layout para la sección de documentación
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-documentation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="documentation-container">
      <div class="documentation-content">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [
    `
      .documentation-container {
        width: 100%;
      }

      .documentation-content {
        max-width: var(--max-width-content);
        margin: 0 auto;
        padding: var(--spacing-lg);
      }
    `,
  ],
})
export class DocumentationComponent {}
