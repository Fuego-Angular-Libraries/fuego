/**
 * Installation Guide Component
 * Componente reutilizable para mostrar guías de instalación
 * Se puede usar en cualquier página de documentación de librerías
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CodeExampleComponent, CodeExample } from '../code-example/code-example.component';

export interface InstallationStep {
  title: string;
  description?: string;
  command?: string;
  codeExample?: CodeExample;
}

@Component({
  selector: 'app-installation-guide',
  standalone: true,
  imports: [CommonModule, CodeExampleComponent],
  template: `
    <div class="installation-container">
      <div class="installation-header">
        <h3 class="installation-title">{{ title || 'Installation' }}</h3>
        <p *ngIf="subtitle" class="installation-subtitle">{{ subtitle }}</p>
      </div>

      <div class="installation-steps">
        <div *ngFor="let step of steps; let i = index" class="installation-step">
          <div class="step-badge">{{ i + 1 }}</div>

          <div class="step-content">
            <h4 class="step-title">{{ step.title }}</h4>

            <p *ngIf="step.description" class="step-description">
              {{ step.description }}
            </p>

            <div *ngIf="step.command" class="step-command">
              <pre><code [innerText]="step.command"></code></pre>
            </div>

            <app-code-example
              *ngIf="step.codeExample"
              [example]="step.codeExample"
            ></app-code-example>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .installation-container {
        margin: var(--spacing-xl) 0;
      }

      .installation-header {
        margin-bottom: var(--spacing-lg);
      }

      .installation-title {
        font-size: clamp(1.5rem, 4vw, 2rem);
        font-weight: 700;
        color: var(--color-text-primary);
        margin: 0 0 var(--spacing-sm) 0;
      }

      .installation-subtitle {
        font-size: clamp(0.9rem, 2vw, 1rem);
        color: var(--color-text-secondary);
        margin: 0;
        line-height: 1.6;
      }

      .installation-steps {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
        margin-top: var(--spacing-lg);
      }

      .installation-step {
        display: flex;
        gap: var(--spacing-lg);
        position: relative;
      }

      .installation-step:not(:last-child)::after {
        content: '';
        position: absolute;
        left: clamp(1.25rem, 2vw, 1.5rem);
        top: clamp(3rem, 6vw, 3.5rem);
        width: 0.0625rem;
        height: clamp(3rem, 6vw, 4rem);
        background: linear-gradient(
          180deg,
          var(--color-primary-alpha-2),
          transparent
        );
      }

      .step-badge {
        flex-shrink: 0;
        width: clamp(2.5rem, 5vw, 3rem);
        height: clamp(2.5rem, 5vw, 3rem);
        background: linear-gradient(
          135deg,
          var(--color-primary),
          var(--color-secondary)
        );
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: 700;
        font-size: clamp(1rem, 2vw, 1.25rem);
        position: relative;
        z-index: 1;
      }

      .step-content {
        flex-grow: 1;
      }

      .step-title {
        font-size: clamp(1.1rem, 2.5vw, 1.3rem);
        font-weight: 600;
        color: var(--color-text-primary);
        margin: 0 0 var(--spacing-sm) 0;
      }

      .step-description {
        font-size: clamp(0.85rem, 1.8vw, 0.95rem);
        color: var(--color-text-secondary);
        margin: 0 0 var(--spacing-md) 0;
        line-height: 1.6;
      }

      .step-command {
        background: var(--color-dark-card);
        border: 0.0625rem solid var(--color-dark-border);
        border-radius: var(--radius-lg);
        overflow-x: auto;
        margin: var(--spacing-md) 0;
      }

      .step-command pre {
        margin: 0;
        padding: var(--spacing-lg);
      }

      .step-command code {
        font-family: 'Monaco', 'Courier New', monospace;
        font-size: clamp(0.8rem, 1.5vw, 0.9rem);
        color: var(--color-primary);
        white-space: pre;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .installation-step {
          flex-direction: column;
        }

        .installation-step:not(:last-child)::after {
          display: none;
        }
      }
    `,
  ],
})
export class InstallationGuideComponent {
  @Input() title = 'Installation';
  @Input() subtitle?: string;
  @Input() steps: InstallationStep[] = [];
}
