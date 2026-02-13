/**
 * Features List Component
 * Componente reutilizable para mostrar características/beneficios
 * Se puede usar en cualquier página de documentación de librerías
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Feature {
  icon?: string;
  title: string;
  description: string;
  badge?: string;
}

@Component({
  selector: 'app-features-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="features-container">
      <div *ngIf="title" class="features-header">
        <h3 class="features-title">{{ title }}</h3>
        <p *ngIf="subtitle" class="features-subtitle">{{ subtitle }}</p>
      </div>

      <div class="features-grid">
        <div *ngFor="let feature of features" class="feature-card">
          <div *ngIf="feature.icon" class="feature-icon">
            {{ feature.icon }}
          </div>

          <h4 class="feature-title">{{ feature.title }}</h4>
          <p class="feature-description">{{ feature.description }}</p>

          <span *ngIf="feature.badge" class="feature-badge">
            {{ feature.badge }}
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .features-container {
        margin: var(--spacing-xl) 0;
      }

      .features-header {
        margin-bottom: var(--spacing-lg);
        text-align: center;
      }

      .features-title {
        font-size: clamp(1.5rem, 4vw, 2rem);
        font-weight: 700;
        color: var(--color-text-primary);
        margin: 0 0 var(--spacing-xs) 0;
      }

      .features-subtitle {
        font-size: clamp(0.9rem, 2vw, 1rem);
        color: var(--color-text-secondary);
        margin: 0;
        line-height: 1.6;
      }

      .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(clamp(14rem, 40vw, 20rem), 1fr));
        gap: var(--spacing-lg);
        margin-top: var(--spacing-lg);
      }

      .feature-card {
        background: var(--color-dark-card);
        border: 0.0625rem solid var(--color-dark-border);
        border-radius: var(--radius-lg);
        padding: var(--spacing-lg);
        transition: all var(--transition-normal);
        display: flex;
        flex-direction: column;
        position: relative;
        overflow: hidden;
      }

      .feature-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 0.25rem;
        background: linear-gradient(
          90deg,
          var(--color-primary),
          var(--color-secondary)
        );
        opacity: 0;
        transition: opacity var(--transition-normal);
      }

      .feature-card:hover {
        border-color: var(--color-primary-alpha-2);
        box-shadow: var(--shadow-primary-md);
        transform: translateY(-0.25rem);
      }

      .feature-card:hover::before {
        opacity: 1;
      }

      .feature-icon {
        font-size: clamp(1.5rem, 4vw, 2rem);
        margin-bottom: var(--spacing-md);
        display: inline-block;
      }

      .feature-title {
        font-size: clamp(1rem, 2.5vw, 1.25rem);
        font-weight: 600;
        color: var(--color-text-primary);
        margin: 0 0 var(--spacing-sm) 0;
      }

      .feature-description {
        font-size: clamp(0.85rem, 1.8vw, 0.95rem);
        color: var(--color-text-secondary);
        margin: 0;
        line-height: 1.6;
        flex-grow: 1;
      }

      .feature-badge {
        display: inline-block;
        margin-top: var(--spacing-md);
        padding: var(--spacing-xs) var(--spacing-sm);
        background: linear-gradient(
          135deg,
          var(--color-primary-alpha-1),
          var(--color-secondary-alpha-1)
        );
        color: var(--color-primary);
        border-radius: var(--radius-sm);
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      @media (max-width: 768px) {
        .features-grid {
          grid-template-columns: 1fr;
        }

        .features-header {
          text-align: left;
        }
      }
    `,
  ],
})
export class FeaturesListComponent {
  @Input() title?: string;
  @Input() subtitle?: string;
  @Input() features: Feature[] = [];
}
